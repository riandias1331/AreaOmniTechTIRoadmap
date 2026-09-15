res.cookie('user', 'Rian', { httpOnly: true, maxAge: 3600000 }); // 1 hour


// A cookie is a small piece of data stored in the user’s browser. It’s sent along with every request to the server.

// Client-side storage

// Can store:

// Session IDs

// Tokens

// Preferences

// Can have options like:

// httpOnly → not accessible via JavaScript (security)

// secure → only sent over HTTPS

// expires / maxAge → lifetime of the cookie


const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = 3000;

app.use(cookieParser());

// Rota que cria um cookie
app.get('/set-cookie', (req, res) => {
  res.cookie('username', 'Rian', { maxAge: 60000, httpOnly: true });
  res.send('Cookie criado com sucesso!');
});

// Rota que lê o cookie
app.get('/get-cookie', (req, res) => {
  const username = req.cookies.username;
  if (username) {
    res.send(`Bem-vindo novamente, ${username}!`);
  } else {
    res.send('Nenhum cookie encontrado.');
  }
});

// Rota que apaga o cookie
app.get('/clear-cookie', (req, res) => {
  res.clearCookie('username');
  res.send('Cookie removido!');
});

app.listen(PORT, () => console.log(`🍪 Servidor rodando em http://localhost:${PORT}`));
