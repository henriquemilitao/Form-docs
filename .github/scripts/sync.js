const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const core = require('@actions/core'); // Importa a biblioteca para outputs do GitHub Actions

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

// Função para extrair dados da tabela de metadados do final do documento
function parseMetadataTable(markdownContent) {
  const metadata = {};
  // Regex que procura pelo cabeçalho da tabela de metadados no final do documento
  const tableRegex = /\|\s*Metadado\s*\|\s*Valor\s*\|\n\|\s*:---.*\|\n([\s\S]*)/;
  const tableMatch = markdownContent.match(tableRegex);

  if (!tableMatch || !tableMatch[1]) {
    console.log('Nenhuma tabela de metadados encontrada.');
    return metadata;
  }
  
  const tableContent = tableMatch[1];
  const rowRegex = /\|\s*\*\*(.*?)\*\*\s*\|\s*(.*?)\s*\|/g;
  let rowMatch;
  while ((rowMatch = rowRegex.exec(tableContent)) !== null) {
    const key = rowMatch[1].trim().toLowerCase().replace(/á/g, 'a').replace(/\s/g, '_');
    metadata[key] = rowMatch[2].trim();
  }
  
  return metadata;
}

async function syncDocs() {
  try {
    const mappingPath = path.join(__dirname, '../../docs-mapping.yml');
    const mappingFile = fs.readFileSync(mappingPath, 'utf8');
    const mapping = yaml.load(mappingFile);

    let hasChanges = false;
    for (const doc of mapping.docs) {
      console.log(`\nSincronizando documento: ${doc.path}`);

      const docResponse = await docs.documents.get({ documentId: doc.id });
      const docTitle = docResponse.data.title;
      console.log(`Título do Google Doc: "${docTitle}"`);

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

      const metadata = parseMetadataTable(markdownContent);
      console.log('Metadados extraídos:', metadata);

      const tableRegex = /\|\s*Metadado\s*\|\s*Valor\s*\|\n\|\s*:---.*\|\n([\s\S]*)/;
      const contentWithoutTable = markdownContent.replace(tableRegex, '').trim();

      const filePath = path.join(__dirname, '../../', doc.path);
      
      // Verifica se o arquivo já existe e se o conteúdo é diferente
      if (fs.existsSync(filePath) && fs.readFileSync(filePath, 'utf8') === contentWithoutTable) {
        console.log('Conteúdo do arquivo não foi alterado. Nenhum commit necessário.');
      } else {
        fs.writeFileSync(filePath, contentWithoutTable);
        console.log(`Arquivo salvo em: ${filePath}`);
        hasChanges = true;
      }

      const commitMessage = `${path.basename(doc.path)}: ${metadata.versao || 'N/A'} - [${metadata.editores || 'N/A'}] - ${metadata.descricao || 'Atualização automática.'}`;
      // Define a mensagem de commit como um output do passo
      core.setOutput('commit_message', commitMessage);
    }
    if (hasChanges) {
      console.log('\nSincronização concluída com sucesso!');
    } else {
      console.log('\nNenhum documento foi alterado. Finalizando sem commits.');
    }
  } catch (error) {
    core.setFailed(`Erro na sincronização: ${error.message}`);
    process.exit(1);
  }
}

syncDocs();
