/****************************************************
 * HTTP NO NODE.JS — GUIA COMPLETO EM UM ÚNICO ARQUIVO
 * --------------------------------------------------
 * IMPORTANTE:
 * - NADA foi removido deste código
 * - O conteúdo foi APENAS ORGANIZADO
 * - Todo texto explicativo foi transformado em COMENTÁRIOS
 * - O arquivo agora funciona como SCRIPT + MATERIAL DE ESTUDO
 ****************************************************/

/****************************************************
 * 1️⃣ CONCEITOS FUNDAMENTAIS DE HTTP (TEORIA)
 ****************************************************/

// HTTP (HyperText Transfer Protocol) é o protocolo usado para comunicação entre cliente e servidor.
// Cliente → navegador, app mobile, frontend
// Servidor → Node.js, Java, Python, etc.
// Modelo: request → response
// Stateless: não guarda estado por padrão

// Estrutura de uma requisição HTTP:
// Request Line: GET /users?id=10 HTTP/1.1
// Headers: Host, Authorization, Content-Type
// Body (opcional): usado em POST, PUT, PATCH

// Estrutura de uma resposta HTTP:
// HTTP/1.1 200 OK
// Content-Type: application/json
// Body: { "message": "Sucesso" }

// Métodos HTTP principais:
// GET (buscar), POST (criar), PUT (atualizar tudo)
// PATCH (atualizar parte), DELETE (remover)
// OPTIONS (CORS), HEAD (somente headers)

// Status Codes:
// 2xx Sucesso 
// 3xx Redirecionamento
// 4xx Erro do cliente 
// 5xx Erro do servidor

/****************************************************
 * 2️⃣ IMPORTAÇÕES (TODAS AGRUPADAS)
 ****************************************************/

const http = require('http');          // HTTP puro do Node.js
const fs = require('fs');              // Sistema de arquivos
const express = require('express');    // Framework HTTP
const cors = require('cors');          // CORS
const jwt = require('jsonwebtoken');   // JWT
const multer = require('multer');      // Upload de arquivos

/****************************************************
 * 3️⃣ HTTP PURO — EXEMPLOS BÁSICOS
 ****************************************************/

// Exemplo simples de servidor HTTP
const server1 = http.createServer((req, res) => {
    console.log(req); // objeto de requisição completo
    res.write('welcome to our page');
    res.end();
});

server1.listen(3000);

// Servidor HTTP que retorna HTML
const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/') {
        fs.readFile('index.html', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Server Error');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

/****************************************************
 * 4️⃣ EXPRESS — PADRÃO DE MERCADO
 ****************************************************/

const app = express();

// Body parser para JSON
app.use(express.json());

// CORS
app.use(cors());

/****************************************************
 * 5️⃣ MIDDLEWARE GLOBAL
 ****************************************************/

app.use((req, res, next) => {
    console.log(`[${req.method}] ${req.url}`);
    next();
});

/****************************************************
 * 6️⃣ ROTAS HTTP (CRUD COMPLETO)
 ****************************************************/

// GET — Query params: /users?page=1
app.get('/users', (req, res) => {
    const page = req.query.page;
    res.status(200).json({ message: 'Lista de usuários', page });
});

// GET — Params: /users/10
app.get('/users/:id', (req, res) => {
    res.json({ userId: req.params.id });
});

// POST — Body
app.post('/users', (req, res) => {
    res.status(201).json({ message: 'Usuário criado', data: req.body });
});

// PUT — Atualização completa
app.put('/users/:id', (req, res) => {
    res.json({ message: 'Usuário atualizado (PUT)' });
});

// PATCH — Atualização parcial
app.patch('/users/:id', (req, res) => {
    res.json({ message: 'Usuário atualizado (PATCH)' });
});

// DELETE
app.delete('/users/:id', (req, res) => {
    res.status(204).end();
});

/****************************************************
 * 7️⃣ HEADERS E REQUEST / RESPONSE
 ****************************************************/

// req: params, query, body, headers
// res: status(), json(), send(), end()

app.get('/headers', (req, res) => {
    res.setHeader('X-App', 'NodeJS-HTTP');
    res.json({ headers: req.headers });
});

/****************************************************
 * 8️⃣ AUTENTICAÇÃO JWT
 ****************************************************/

const SECRET = 'segredo_super_secreto';

app.post('/login', (req, res) => {
    const token = jwt.sign({ userId: 1 }, SECRET, { expiresIn: '1h' });
    res.json({ token });
});

function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'Token não enviado' });

    const token = authHeader.split(' ')[1];
    try {
        jwt.verify(token, SECRET);
        next();
    } catch {
        res.status(401).json({ error: 'Token inválido' });
    }
}

app.get('/private', authMiddleware, (req, res) => {
    res.json({ message: 'Acesso autorizado' });
});

/****************************************************
 * 9️⃣ COOKIES
 ****************************************************/

app.get('/cookie', (req, res) => {
    res.cookie('token', 'abc123', { httpOnly: true, secure: false });
    res.send('Cookie criado');
});

/****************************************************
 * 🔟 UPLOAD DE ARQUIVOS
 ****************************************************/

const upload = multer({ dest: 'uploads/' });

app.post('/upload', upload.single('file'), (req, res) => {
    res.send('Arquivo enviado com sucesso');
});

/****************************************************
 * 1️⃣1️⃣ STREAMING
 ****************************************************/

app.get('/video', (req, res) => {
    fs.createReadStream('video.mp4').pipe(res);
});

/****************************************************
 * 1️⃣2️⃣ STATUS CODES E BOAS PRÁTICAS REST
 ****************************************************/

app.get('/status', (req, res) => {
    res.status(500).json({ error: 'Erro interno do servidor' });
});

// REST:
// ✔ /users
// ❌ /getUsers
// Versionar API: /api/v1
// Usar status codes corretos

/****************************************************
 * 1️⃣3️⃣ PERFORMANCE E PRODUÇÃO (TEORIA)
 ****************************************************/

// Keep-Alive | Gzip | Cache-Control
// Fastify | Cluster | PM2
// Nginx | Logs | Rate Limit | Helmet

/****************************************************
 * 1️⃣4️⃣ INICIAR SERVIDOR EXPRESS
 ****************************************************/

app.listen(3000, () => {
    console.log('Express rodando na porta 3000');
});
