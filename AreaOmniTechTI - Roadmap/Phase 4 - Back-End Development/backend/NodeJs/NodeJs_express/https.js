// 1️⃣ O que são HTTP e HTTPS (bem direto)

// HTTP → comunicação sem criptografia (dados “abertos”).

// HTTPS → comunicação criptografada com SSL/TLS (segura).

// 👉 Em Node.js:

// HTTP → módulo http

// HTTPS → módulo https

// 2️⃣ Servidor HTTP básico em Node.js
// 📌 Exemplo simples (porta 3000)
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Servidor HTTP funcionando!');
});

server.listen(3000, () => {
  console.log('HTTP rodando em http://localhost:3000');
});


// ▶ Executar:

// node index.js

// 3️⃣ Servidor HTTPS básico em Node.js

// Para HTTPS você precisa de certificado SSL.

// 📌 Estrutura de arquivos
// /cert
//  ├─ key.pem
//  ├─ cert.pem
// index.js

// 📌 Criar certificado local (desenvolvimento)
// openssl req -x509 -newkey rsa:2048 -nodes \
// -keyout key.pem -out cert.pem -days 365

// 📌 Servidor HTTPS
const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('./cert/key.pem'),
  cert: fs.readFileSync('./cert/cert.pem')
};

const server = https.createServer(options, (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Servidor HTTPS seguro!');
});

server.listen(3443, () => {
  console.log('HTTPS rodando em https://localhost:3443');
});


// ⚠ O navegador vai alertar que o certificado não é confiável (normal em local).

// 4️⃣ HTTP e HTTPS juntos (redirecionando)
// 🔁 HTTP → HTTPS (boas práticas)
const http = require('http');

http.createServer((req, res) => {
  res.writeHead(301, {
    Location: `https://${req.headers.host}${req.url}`
  });
  res.end();
}).listen(3000);

// 5️⃣ Requisições HTTP/HTTPS (client-side no Node)
// 📌 HTTP GET
const http = require('http');

http.get('http://example.com', (res) => {
  let data = '';

  res.on('data', chunk => data += chunk);
  res.on('end', () => console.log(data));
});

// 📌 HTTPS GET
const https = require('https');

https.get('https://jsonplaceholder.typicode.com/posts/1', (res) => {
  let data = '';

  res.on('data', chunk => data += chunk);
  res.on('end', () => console.log(data));
});

// 6️⃣ Usando com Express (mais comum no mercado)
// 📌 HTTP com Express
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Express HTTP');
});

app.listen(3000);

// 📌 HTTPS com Express
const https = require('https');
const fs = require('fs');
const express = require('express');

const app = express();

const options = {
  key: fs.readFileSync('./cert/key.pem'),
  cert: fs.readFileSync('./cert/cert.pem')
};

app.get('/', (req, res) => {
  res.send('Express HTTPS');
});

https.createServer(options, app).listen(3443);

// 7️⃣ Quando usar HTTP ou HTTPS (realidade do mercado)
// Situação	Usar
// Produção	✅ HTTPS (obrigatório)
// APIs públicas	✅ HTTPS
// Login / Senha / Token	✅ HTTPS
// Teste local rápido	⚠ HTTP
// Backend profissional	✅ HTTPS

// 👉 Hoje HTTPS é padrão, HTTP geralmente só para:

// testes locais

// redirecionamento

// 8️⃣ Certificados em produção (resumo rápido)

// Grátis: Let’s Encrypt

// Cloud: Nginx / Cloudflare / Load Balancer

// Node raramente gerencia SSL direto em produção