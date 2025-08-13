const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const core = require('@actions/core');
const crypto = require('crypto');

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
 * @returns {{content: string, hasNewImages: boolean}}
 */
function processAndReplaceBase64Images(markdownContent) {
    let newContent = markdownContent;
    let hasNewImages = false;
    const assetsMapping = {};

    if (fs.existsSync(ASSETS_DIR)) {
        const existingFiles = fs.readdirSync(ASSETS_DIR);
        for (const fileName of existingFiles) {
            const buffer = fs.readFileSync(path.join(ASSETS_DIR, fileName));
            const hash = hashBuffer(buffer);
            assetsMapping[hash] = fileName;
        }
    } else {
        fs.mkdirSync(ASSETS_DIR, { recursive: true });
    }

    const base64ImageRegex = /!\[.*?]\((data:image\/png;base64,.*?)\)/g;
    let match;
    let nextImageNumber = fs.readdirSync(ASSETS_DIR).length + 1;

    while ((match = base64ImageRegex.exec(markdownContent)) !== null) {
        const base64Data = match[1].split(',')[1];
        const buffer = Buffer.from(base64Data, 'base64');
        const hash = hashBuffer(buffer);

        if (assetsMapping[hash]) {
            const existingFileName = assetsMapping[hash];
            newContent = newContent.replace(match[1], `./.assets/${existingFileName}`);
        } else {
            const newFileName = `image${nextImageNumber}.png`;
            fs.writeFileSync(path.join(ASSETS_DIR, newFileName), buffer);
            assetsMapping[hash] = newFileName;
            newContent = newContent.replace(match[1], `./.assets/${newFileName}`);
            hasNewImages = true;
            nextImageNumber++;
        }
    }
    
    return { content: newContent, hasNewImages };
}

/**
 * Analisa a tabela de histórico de versões do documento Markdown.
 * @param {string} markdownContent
 * @returns {{ version: string, authors: string[], summary: string } | null}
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

      const { content: processedContent, hasNewImages } = processAndReplaceBase64Images(markdownContent);
      if (hasNewImages) {
          filesToCommit.push(ASSETS_DIR);
          console.log('Novas imagens encontradas e salvas em .assets/.');
      }

      const historyEntry = parseHistoryTable(processedContent);
      console.log('Histórico extraído:', historyEntry);

      const filePath = path.join(__dirname, '../../', doc.path);
      fs.mkdirSync(path.dirname(filePath), { recursive: true });

      const existingContent = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : '';

      if (processedContent !== existingContent) {
        fs.writeFileSync(filePath, processedContent);
        console.log(`Arquivo salvo em: ${filePath}`);
        
        if (historyEntry) {
            const commitTitle = historyEntry.summary.trim();
            const commitBody = `Versão: ${historyEntry.version}\nAutor(es): ${historyEntry.authors.join(', ')}`;
            const fullMessage = `${commitTitle}\n\n${commitBody}`;
            allCommitMessages.push(fullMessage);
            filesToCommit.push(filePath);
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
