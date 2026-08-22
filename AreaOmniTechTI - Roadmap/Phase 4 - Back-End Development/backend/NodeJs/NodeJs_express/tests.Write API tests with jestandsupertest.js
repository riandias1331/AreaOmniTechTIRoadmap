/*
  ==============================================
  WRITE API TESTS COM JEST + SUPERTTEST – NODE.JS (2026)
  Tutorial completo com Express
  Funcionalidades testadas:
  - Registro de usuário
  - Login e geração de token JWT
  - Acesso a rota protegida
  - Tratamento de erros (401, dados inválidos)
  ==============================================
*/

// Primeiro: Instale as dependências (rode no terminal)
console.log(`
Passo 1: Instale as dependências
npm init -y
npm install express jsonwebtoken bcryptjs
npm install --save-dev jest supertest
`);

// Configuração do Jest (package.json)
console.log(`
Passo 2: Adicione no package.json
"scripts": {
  "test": "jest",
  "test:watch": "jest --watch"
}
`);

// jest.config.js (opcional, mas recomendado)
console.log(`
Passo 3: Crie jest.config.js (na raiz)
module.exports = {
  testEnvironment: "node",
  testMatch: ["**/__tests__/**/*.js", "**/*.test.js"],
  clearMocks: true,
};
`);

// Exemplo de app Express (salve como app.js)
const exampleApp = `
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
app.use(express.json());

const SECRET = 'segredo-super-secreto';
let users = [];

// Registro
app.post('/api/register', async (req, res) => {
  const { nome, email, senha } = req.body;
  if (!nome || !email || !senha) {
    return res.status(400).json({ success: false, message: 'Todos os campos são obrigatórios' });
  }

  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.status(400).json({ success: false, message: 'Email já cadastrado' });
  }

  const hashedPassword = await bcrypt.hash(senha, 10);
  const newUser = { id: Date.now().toString(), nome, email, senha: hashedPassword };
  users.push(newUser);

  res.status(201).json({
    success: true,
    data: { user: { id: newUser.id, nome, email } }
  });
});

// Login
app.post('/api/login', async (req, res) => {
  const { email, senha } = req.body;
  const user = users.find(u => u.email === email);
  if (!user || !(await bcrypt.compare(senha, user.senha))) {
    return res.status(401).json({ success: false, message: 'Credenciais inválidas' });
  }

  const token = jwt.sign({ id: user.id, email: user.email }, SECRET, { expiresIn: '1h' });
  res.json({ success: true, data: { token } });
});

// Rota protegida
app.get('/api/protected', (req, res) => {
  const token = req.headers.authorization?.split('Bearer ')[1];
  if (!token) return res.status(401).json({ success: false, message: 'Token requerido' });

  try {
    jwt.verify(token, SECRET);
    res.json({ success: true, message: 'Acesso permitido à rota protegida!' });
  } catch (err) {
    res.status(401).json({ success: false, message: 'Token inválido' });
  }
});

module.exports = app;
`;

// ===== TESTES REAIS COM JEST + SUPERTTEST =====
const tests = `
// app.test.js
const request = require('supertest');
const app = require('./app'); // importe seu app Express

describe('API Auth Tests - Jest + Supertest', () => {
  let token = '';
  let userId = '';

  // Teste 1: Registro de usuário
  it('POST /api/register - deve criar usuário com sucesso', async () => {
    const res = await request(app)
      .post('/api/register')
      .send({
        nome: 'Rian Teste',
        email: 'rian@teste.com',
        senha: 'senha123'
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.email).toBe('rian@teste.com');
    userId = res.body.data.user.id;
  });

  // Teste 2: Registro duplicado (deve falhar)
  it('POST /api/register - email duplicado deve retornar erro', async () => {
    const res = await request(app)
      .post('/api/register')
      .send({
        nome: 'Rian Duplicado',
        email: 'rian@teste.com',
        senha: 'outrasenha'
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toBe('Email já cadastrado');
  });

  // Teste 3: Login válido
  it('POST /api/login - deve retornar token JWT', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({
        email: 'rian@teste.com',
        senha: 'senha123'
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
    token = res.body.data.token; // salva token para próximos testes
  });

  // Teste 4: Login inválido
  it('POST /api/login - credenciais erradas devem retornar 401', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({
        email: 'rian@teste.com',
        senha: 'senha_errada'
      });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  // Teste 5: Acesso à rota protegida com token válido
  it('GET /api/protected - deve permitir acesso com token válido', async () => {
    const res = await request(app)
      .get('/api/protected')
      .set('Authorization', \`Bearer \${token}\`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('Acesso permitido à rota protegida!');
  });

  // Teste 6: Acesso à rota protegida sem token
  it('GET /api/protected - deve bloquear acesso sem token', async () => {
    const res = await request(app)
      .get('/api/protected');

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });
});
`;

// Como rodar
console.log(`
Passo final: Rode os testes
npm test                    # executa uma vez
npm run test:watch          # fica observando mudanças
`);

// Resultado esperado
console.log(`
Quando passar, você verá:
 PASS  ./app.test.js
  API Auth Tests - Jest + Supertest
    ✓ POST /api/register - deve criar usuário com sucesso
    ✓ POST /api/register - email duplicado deve retornar erro
    ✓ POST /api/login - deve retornar token JWT
    ✓ POST /api/login - credenciais erradas devem retornar 401
    ✓ GET /api/protected - deve permitir acesso com token válido
    ✓ GET /api/protected - deve bloquear acesso sem token

Test Suites: 1 passed, 1 total
Tests:       6 passed, 6 total
`);

console.log("🚀 Pronto! Você agora sabe escrever testes de API profissionais com Jest + Supertest!");
console.log("Próximos passos: adicionar testes com banco de dados (Prisma/Jest-Mongo), cobertura de código e CI/CD.");