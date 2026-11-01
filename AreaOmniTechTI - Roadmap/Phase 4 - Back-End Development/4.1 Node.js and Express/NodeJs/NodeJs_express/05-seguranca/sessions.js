const express = require('express');
const session = require('express-session');

const app = express();
const PORT = 3000;

// Middleware de sessão
app.use(session({
  secret: 'chaveUltraSecreta',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 60000 } // 1 min
}));

// Rota que cria uma sessão
app.get('/login', (req, res) => {
  req.session.user = 'Rian';
  res.send('Sessão criada!');
});

// Rota que lê a sessão
app.get('/dashboard', (req, res) => {
  if (req.session.user) {
    res.send(`Bem-vindo ${req.session.user}, sua sessão está ativa!`);
  } else {
    res.send('Nenhuma sessão encontrada.');
  }
});

// Rota que apaga a sessão
app.get('/logout', (req, res) => {
  req.session.destroy();
  res.send('Sessão encerrada!');
});

app.listen(PORT, () => console.log(`🧠 Servidor rodando em http://localhost:${PORT}`));



// Sessions mongodb ou redis para produção
// Sessions são armazenadas no servidor, e o cliente recebe apenas um ID de sessão via cookie.  
// Útil para autenticação, carrinhos de compra, etc.    
// Pode armazenar mais dados sensíveis, já que não ficam no cliente.
// Pode ter opções como:
// secret → chave para assinar o ID da sessão
// resave → força salvar a sessão mesmo sem alterações
// saveUninitialized → salva sessões novas, mesmo sem dados
// cookie → configurações do cookie de sessão (maxAge, httpOnly, secure)
// Exemplo de uso:
// req.session.user = 'Rian';
// delete req.session.user;
// req.session.destroy();   


require('dotenv').config();
const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');
const MongoStore = require('connect-mongo');

// const app = express();
// const PORT = process.env.PORT || 3000;

// Conecta ao MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Conectado ao MongoDB'))
  .catch(err => console.error('❌ Erro MongoDB:', err));

app.use(cookieParser());

// Configuração da sessão usando MongoDB
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
    collectionName: 'sessions', // Nome da coleção
    ttl: 60 * 60, // Tempo de vida da sessão (1h)
  }),
  cookie: {
    maxAge: 1000 * 60 * 10, // 10 min
    httpOnly: true, // segurança
  }
}));

// Rota para criar sessão
app.get('/login', (req, res) => {
  req.session.user = 'Rian';
  res.cookie('theme', 'dark');
  res.send('Sessão criada e salva no MongoDB!');
});

// Rota para ler sessão
app.get('/dashboard', (req, res) => {
  if (req.session.user) {
    res.send(`Sessão ativa no MongoDB para o usuário: ${req.session.user}`);
  } else {
    res.send('Nenhuma sessão encontrada.');
  }
});

// Rota para logout
app.get('/logout', async (req, res) => {
  await req.session.destroy();
  res.clearCookie('connect.sid');
  res.send('Sessão removida do MongoDB e cookie apagado!');
});

app.listen(PORT, () => console.log(`🚀 Servidor rodando em http://localhost:${PORT}`));


// O que acontece quando o usuário faz login

// Quando o usuário faz login (ex: acessa /login):

// O servidor cria um objeto de sessão:

// req.session.user = 'Rian';


// Essa sessão é salva no MongoDB (no documento da coleção sessions);

// O servidor envia um cookie para o navegador, geralmente chamado connect.sid, que contém o ID da sessão (não o login nem a senha!);

// Toda vez que o usuário faz uma nova requisição, o navegador envia automaticamente esse cookie, e o servidor reconhece:

// “Ah, esse ID pertence à sessão do Rian”.

// ✅ Resultado: o usuário continua logado, mesmo se atualizar a página ou fizer outra requisição.

// ⏳ 2️⃣ Quanto tempo a sessão dura

// Isso é configurável e depende de duas variáveis:

// 🕒 A) cookie.maxAge (tempo no navegador)

// Define por quanto tempo o cookie fica válido no navegador.

// Exemplo:

// cookie: { maxAge: 1000 * 60 * 10 } // 10 minutos


// Depois de 10 minutos, o cookie expira → o navegador apaga → o servidor não consegue mais identificar o usuário.

// 📦 B) ttl (tempo no MongoDB)

// Define por quanto tempo o registro da sessão fica salvo no banco de dados:

// store: MongoStore.create({
//   ttl: 60 * 60 // 1 hora
// })


// Ou seja:

// Mesmo se o cookie ainda existir, se o documento no banco expirar, o servidor não reconhecerá mais aquele ID.

// 🔹 Sessão expira quando o primeiro dos dois acaba (cookie ou banco).

// 🔐 3️⃣ O que acontece no logout

// Quando o usuário acessa /logout:

// req.session.destroy(); // apaga sessão no MongoDB
// res.clearCookie('connect.sid'); // apaga cookie do navegador


// 👉 Isso encerra completamente a sessão.
// Mesmo que ele tente voltar ao /dashboard, o servidor não encontra mais o ID.

// ✅ Resultado:
// Ele precisa fazer login novamente (ou seja, criar uma nova sessão).

// 🔁 4️⃣ Resumo do ciclo de vida da sessão
// Etapa	Ação	Onde os dados estão
// Login	Cria sessão e cookie	MongoDB e navegador
// Navegação	Cookie é enviado, sessão reconhecida	MongoDB
// Expiração	Cookie ou sessão expiram	Perde acesso
// Logout	Destroi sessão e apaga cookie	Limpa tudo
// 💡 5️⃣ Exemplo prático

// Digamos que:

// cookie: { maxAge: 10 * 60 * 1000 } // 10 min
// ttl: 60 * 60 // 1h


// O usuário fica logado por até 10 minutos sem interação (por causa do cookie).

// Se ele fizer uma nova requisição antes de expirar, o cookie é renovado (se você quiser).

// Ao clicar em logout, ele perde o acesso e precisa logar de novo.