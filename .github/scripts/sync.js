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

const REPO_ROOT = path.join(__dirname, '../../');
const ASSETS_DIR = path.join(REPO_ROOT, '.assets');
const ASSETS_REF_FILE = path.join(ASSETS_DIR, 'image_hashes.json');

function hashBuffer(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

function processAndReplaceBase64Images(markdownContent) {
  console.log('--- INICIANDO PROCESSAMENTO DE IMAGENS ---');
  let newContent = markdownContent;
  let hasNewImages = false;
  
  if (!fs.existsSync(ASSETS_DIR)) {
    console.log(`Diretório .assets não existe em ${ASSETS_DIR}. Criando...`);
    fs.mkdirSync(ASSETS_DIR, { recursive: true });
  } else {
    console.log(`Diretório .assets já existe em ${ASSETS_DIR}.`);
  }
  
  let assetsMapping = {};
  if (fs.existsSync(ASSETS_REF_FILE)) {
    console.log(`Arquivo de hashes encontrado em ${ASSETS_REF_FILE}. Carregando...`);
    try {
      assetsMapping = JSON.parse(fs.readFileSync(ASSETS_REF_FILE, 'utf8'));
      console.log('Hashes existentes carregados:', Object.keys(assetsMapping).length);
    } catch (e) {
      console.error(`Erro ao ler o arquivo de hashes. Reinicializando o cache. Erro: ${e.message}`);
    }
  } else {
    console.log('Arquivo de hashes não encontrado. Iniciando um novo cache.');
  }

  const hashToFilename = {};
  for (const [filename, hash] of Object.entries(assetsMapping)) {
    hashToFilename[hash] = filename;
  }

  let nextImageNumber = fs.readdirSync(ASSETS_DIR).filter(f => f !== 'image_hashes.json').length + 1;
  console.log(`Próximo número de imagem disponível: ${nextImageNumber}`);

  const base64RefRegex = /(\[.*?\]:\s*)(<data:image\/(?:png|jpeg|gif);base64,.*?)(>)/gm;
  let newImagesFound = [];

  newContent = newContent.replace(base64RefRegex, (match, p1, p2, p3) => {
    const imageId = p1.replace(/[\[\]: ]/g, '');
    const base64Content = p2;
    const base64Data = base64Content.split(',')[1];
    const buffer = Buffer.from(base64Data, 'base64');
    const hash = hashBuffer(buffer);

    console.log(`  - Processando referência [${imageId}]. Hash calculado: ${hash.substring(0, 10)}...`);

    let newFileName = null;
    let isDuplicate = !!hashToFilename[hash];

    if (isDuplicate) {
      newFileName = hashToFilename[hash];
      console.log(`    -> Imagem é duplicada. Usando o arquivo existente: .assets/${newFileName}`);
    } else {
      newFileName = `image${nextImageNumber}.png`;
      fs.writeFileSync(path.join(ASSETS_DIR, newFileName), buffer);
      assetsMapping[newFileName] = hash;
      newImagesFound.push(newFileName);
      hasNewImages = true;
      nextImageNumber++;
      console.log(`    -> Nova imagem encontrada. Salvando como: .assets/${newFileName}`);
    }
    
    return `[${imageId}]: ./.assets/${newFileName}`;
  });

  if (newImagesFound.length > 0) {
      console.log(`Novas imagens salvas: ${newImagesFound.join(', ')}`);
      // Re-escreve o arquivo de hashes
      fs.writeFileSync(ASSETS_REF_FILE, JSON.stringify(assetsMapping, null, 2));
      console.log('Arquivo de hashes atualizado.');
  } else {
      console.log('Nenhuma nova imagem Base64 encontrada para salvar.');
  }

  console.log('--- FIM DO PROCESSAMENTO DE IMAGENS ---');
  return { content: newContent, hasNewImages };
}

// ... (Restante do script) ...

async function syncDocs() {
  try {
    const mappingPath = path.join(REPO_ROOT, 'docs-mapping.yml');
    console.log(`Lendo arquivo de mapeamento: ${mappingPath}`);
    const mappingFile = fs.readFileSync(mappingPath, 'utf8');
    const mapping = yaml.load(mappingFile);

    let hasChanges = false;
    let allCommitMessages = [];
    const filesToCommit = [];

    for (const doc of mapping.docs) {
      console.log(`\n--- SINCRONIZANDO DOCUMENTO: "${doc.path}" ---`);

      const docResponse = await docs.documents.get({ documentId: doc.id });
      const docTitle = docResponse.data.title;
      console.log(`Documento do Google Docs encontrado: "${docTitle}"`);

      const markdownResponse = await drive.files.export({
        fileId: doc.id,
        mimeType: 'text/markdown',
      }, { responseType: 'stream' });

      let markdownContent = '';
      await new Promise((resolve, reject) => {
        markdownResponse.data
          .on('data', chunk => markdownContent += chunk)
          .on('end', () => {
            console.log('Download do conteúdo Markdown concluído.');
            resolve();
          })
          .on('error', reject);
      });

      const { content: processedContent, hasNewImages } = processAndReplaceBase64Images(markdownContent);
      
      const filePath = path.join(REPO_ROOT, doc.path);
      fs.mkdirSync(path.dirname(filePath), { recursive: true });

      const existingContent = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : '';
      console.log(`Comparando conteúdo do arquivo. Tamanho existente: ${existingContent.length} bytes, Tamanho processado: ${processedContent.length} bytes.`);

      if (processedContent !== existingContent || hasNewImages) {
        fs.writeFileSync(filePath, processedContent);
        console.log(`=> Arquivo salvo com sucesso em: ${filePath}`);
        
        const historyEntry = parseHistoryTable(processedContent);
        if (historyEntry) {
            console.log(`=> Alteração na tabela de histórico detectada. Versão: ${historyEntry.version}`);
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
            console.log(`=> AVISO: Tabela de histórico não encontrada ou inválida para "${doc.path}". Nenhuma mensagem de commit automática será gerada.`);
            console.log('   (O arquivo ainda será comitado se houver outras alterações.)');
        }
      } else {
        console.log(`=> Conteúdo do arquivo não foi alterado. Nenhum commit necessário.`);
      }
    }
    
    // ... (restante da lógica de commit e saída) ...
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
