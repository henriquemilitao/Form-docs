const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const core = require('@actions/core');
const crypto = require('crypto'); // Para gerar hashes das imagens

const credentials = {
  client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
  private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
};

const auth = new google.auth.GoogleAuth({
  credentials,
  scopes: [
    'https://www.googleapis.com/auth/drive',
    'https://www.googleapis.com/auth/documents.readonly',
  ],
});

const drive = google.drive({ version: 'v3', auth });
const docs = google.docs({ version: 'v1', auth });

const ASSETS_DIR = path.join(__dirname, '../../.assets');

function hashBuffer(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

/**
 * Lógica para gerenciar e substituir imagens em Base64 por referências de arquivo.
 * @param {string} markdownContent Conteúdo Markdown
 * @returns {{content: string, hasNewImages: boolean, processedImages: Map<string, string>}}
 */
function processAndReplaceBase64Images(markdownContent) {
  let newContent = markdownContent;
  let hasNewImages = false;
  const processedImages = new Map(); // Mapeia o ID da imagem (ex: 'image1') para o nome do arquivo

  if (!fs.existsSync(ASSETS_DIR)) {
    fs.mkdirSync(ASSETS_DIR, { recursive: true });
  }

  // Encontra todas as referências de imagem em Base64
  const base64RefRegex = /^\[(image\d+)\]: <(data:image\/png;base64,.*?)>$/gm;
  let match;
  let nextImageNumber = fs.readdirSync(ASSETS_DIR).length + 1;

  while ((match = base64RefRegex.exec(markdownContent)) !== null) {
    const imageId = match[1]; // Ex: 'image1'
    const base64Data = match[2].split(',')[1];
    const buffer = Buffer.from(base64Data, 'base64');
    const hash = hashBuffer(buffer);

    // Procura por um arquivo existente com o mesmo hash
    let existingFileName = null;
    const existingFiles = fs.readdirSync(ASSETS_DIR);
    for (const fileName of existingFiles) {
        if (hashBuffer(fs.readFileSync(path.join(ASSETS_DIR, fileName))) === hash) {
            existingFileName = fileName;
            break;
        }
    }

    if (existingFileName) {
      // Se for duplicada, usa a referência do arquivo existente
      newContent = newContent.replace(`[${imageId}]: <${match[2]}>`, `[${imageId}]: ./.assets/${existingFileName}`);
      processedImages.set(imageId, `./.assets/${existingFileName}`);
    } else {
      // Se for nova, salva a imagem em .assets
      const newFileName = `image${nextImageNumber}.png`;
      fs.writeFileSync(path.join(ASSETS_DIR, newFileName), buffer);
      newContent = newContent.replace(`[${imageId}]: <${match[2]}>`, `[${imageId}]: ./.assets/${newFileName}`);
      processedImages.set(imageId, `./.assets/${newFileName}`);
      hasNewImages = true;
      nextImageNumber++;
    }
  }

  return { content: newContent, hasNewImages, processedImages };
}

/**
 * Analisa a tabela de histórico de versões do documento Markdown.
 */
function parseHistoryTable(markdownContent) {
    const historyTableRegex = /\|\s*Versão\s*\|\s*Publicação\s*\|\s*Autor\(es\)\s*\|\s*Resumo das alterações\s*\|\n(?:\|.*\|)+\n(\|\s*(.*?)\s*\|\s*(.*?)\s*\|\s*([\s\S]*?)\s*\|\s*(.*?)\s*\|)/;
    const match = markdownContent.match(historyTableRegex);

    if (match && match[2] && match[4] && match[5]) {
        const version = match[2].trim();
        const authors = match[4].trim().split('\n').map(a => a.trim().replace(/^- /g, ''));
        const summary = match[5].trim();
        return { version, authors, summary };
    }
    return null;
}

/**
 * Lógica principal de sincronização de documentos.
 */
async function syncDocs() {
  try {
    const mappingPath = path.join(__dirname, '../../docs-mapping.yml');
    const mappingFile = fs.readFileSync(mappingPath, 'utf8');
    const mapping = yaml.load(mappingFile);

    let hasChanges = false;
    let allCommitMessages = [];
    const filesToCommit = [];

    for (const doc of mapping.docs) {
      console.log(`\nSincronizando documento: ${doc.path}`);

      const docResponse = await docs.documents.get({ documentId: doc.id });
      const docTitle = docResponse.data.title;

      const markdownResponse = await drive.files.export({
        fileId: doc.id,
        mimeType: 'text/markdown',
      }, { responseType: 'stream' });

      let markdownContent = '';
      await new Promise((resolve, reject) => {
        markdownResponse.data
          .on('data', chunk => markdownContent += chunk)
          .on('end', resolve)
          .on('error', reject);
      });

      // ✨ PONTO-CHAVE: Processa imagens antes de salvar o arquivo ✨
      const { content: processedContent, hasNewImages } = processAndReplaceBase64Images(markdownContent);
      
      const filePath = path.join(__dirname, '../../', doc.path);
      fs.mkdirSync(path.dirname(filePath), { recursive: true });

      const existingContent = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : '';

      if (processedContent !== existingContent) {
        fs.writeFileSync(filePath, processedContent);
        console.log(`Arquivo salvo em: ${filePath}`);
        
        const historyEntry = parseHistoryTable(processedContent);
        if (historyEntry) {
            const commitTitle = historyEntry.summary.trim();
            const commitBody = `Versão: ${historyEntry.version}\nAutor(es): ${historyEntry.authors.join(', ')}`;
            const fullMessage = `${commitTitle}\n\n${commitBody}`;
            allCommitMessages.push(fullMessage);
            filesToCommit.push(filePath);
            if (hasNewImages) {
                filesToCommit.push(ASSETS_DIR);
            }
            hasChanges = true;
        } else {
            console.log(`AVISO: Tabela de histórico não encontrada ou inválida para "${doc.path}". Nenhuma mensagem de commit automática será gerada.`);
        }
      } else {
        console.log(`Conteúdo do arquivo não foi alterado. Nenhum commit necessário.`);
      }
    }

    if (hasChanges || filesToCommit.length > 0) {
      const finalCommitMessage = allCommitMessages.join('\n\n');
      core.setOutput('commit_message', finalCommitMessage || 'docs: Sincronização automática de documentos.');
      console.log('\nSincronização concluída com sucesso!');
      console.log('Arquivos a serem comitados:', filesToCommit);
    } else {
      console.log('\nNenhum documento foi alterado. Finalizando sem commits.');
      core.setOutput('commit_message', 'docs: Nenhuma alteração na documentação.');
    }
  } catch (error) {
    core.setFailed(`Erro na sincronização: ${error.message}`);
    process.exit(1);
  }
}

syncDocs();
