/*
  ==============================================
  HANDLE FILE UPLOADS COM MULTER – NODE.JS (2026)
  Tutorial completo com Express + Multer
  Funcionalidades:
  - Upload de 1 arquivo
  - Upload de múltiplos arquivos
  - Validação de tipo (apenas imagens)
  - Limite de tamanho (2MB)
  - Armazenamento em pasta 'uploads/'
  ==============================================
*/

const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Criar pasta uploads se não existir
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
  console.log('📁 Pasta "uploads" criada!');
}

const app = express();
const PORT = 3000;

// Configuração do Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Pasta onde os arquivos serão salvos
  },
  filename: (req, file, cb) => {
    // Nome único: timestamp + nome original
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// Filtros: apenas imagens (jpg, jpeg, png, gif)
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Erro: Apenas imagens são permitidas! (jpeg, jpg, png, gif)'));
  }
};

// Configuração final do Multer
const upload = multer({
  storage: storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB máximo
  fileFilter: fileFilter
});

// Servir arquivos estáticos (pra ver as imagens depois)
app.use('/uploads', express.static('uploads'));

// Página inicial com formulário
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <title>Upload com Multer</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; }
        h1 { color: #0066ff; }
        form { margin: 30px 0; padding: 20px; border: 1px solid #ccc; border-radius: 8px; }
        input[type="file"] { margin: 10px 0; }
        button { padding: 10px 20px; background: #0066ff; color: white; border: none; border-radius: 4px; cursor: pointer; }
        .uploaded { margin-top: 20px; }
        img { max-width: 300px; margin: 10px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
      </style>
    </head>
    <body>
      <h1>🚀 Upload de Arquivos com Multer</h1>
      
      <h2>1. Upload de um único arquivo</h2>
      <form action="/upload-single" method="post" enctype="multipart/form-data">
        <input type="file" name="avatar" accept="image/*" required />
        <button type="submit">Enviar 1 Arquivo</button>
      </form>

      <h2>2. Upload de múltiplos arquivos (máx 5)</h2>
      <form action="/upload-multiple" method="post" enctype="multipart/form-data">
        <input type="file" name="photos" multiple accept="image/*" required />
        <button type="submit">Enviar Vários Arquivos</button>
      </form>
    </body>
    </html>
  `);
});

// Rota: Upload de 1 arquivo
app.post('/upload-single', upload.single('avatar'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('Nenhum arquivo enviado ou tipo inválido.');
  }

  res.send(`
    <h2>✅ Upload único realizado com sucesso!</h2>
    <p><strong>Nome original:</strong> ${req.file.originalname}</p>
    <p><strong>Nome salvo:</strong> ${req.file.filename}</p>
    <p><strong>Tamanho:</strong> ${(req.file.size / 1024).toFixed(2)} KB</p>
    <p><strong>Caminho:</strong> /uploads/${req.file.filename}</p>
    <div class="uploaded">
      <h3>Pré-visualização:</h3>
      <img src="/uploads/${req.file.filename}" alt="Uploaded image">
    </div>
    <br><a href="/">← Voltar</a>
  `);
});

// Rota: Upload de múltiplos arquivos (máx 5)
app.post('/upload-multiple', upload.array('photos', 5), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).send('Nenhum arquivo enviado ou tipo inválido.');
  }

  let imagesHtml = req.files.map(file => `
    <img src="/uploads/${file.filename}" alt="${file.originalname}">
  `).join('');

  res.send(`
    <h2>✅ Upload múltiplo realizado com sucesso!</h2>
    <p><strong>Total de arquivos:</strong> ${req.files.length}</p>
    <div class="uploaded">
      <h3>Imagens enviadas:</h3>
      ${imagesHtml}
    </div>
    <br><a href="/">← Voltar</a>
  `);
});

// Tratamento de erros do Multer
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).send('Erro: Arquivo muito grande! Máximo 2MB.');
    }
    if (error.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).send('Erro: Muitos arquivos! Máximo 5.');
    }
  }
  if (error.message.includes('Apenas imagens')) {
    return res.status(400).send(error.message);
  }
  res.status(500).send('Erro interno no servidor.');
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📂 Arquivos salvos em: ${uploadDir}`);
});