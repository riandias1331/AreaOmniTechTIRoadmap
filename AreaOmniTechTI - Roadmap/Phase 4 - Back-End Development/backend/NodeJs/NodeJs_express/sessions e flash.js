// O connect-flash é um middleware para o Express.js usado para armazenar mensagens temporárias que são exibidas ao usuário na próxima requisição. Ele funciona bem com express-session.

// Para que serve?
// Exibir mensagens como:
// Sucesso ao logar.
// Erros ao cadastrar ou logar.
// Feedbacks de ações.


// install
//npm install express-session connect-mongo connect-flash


// Configuração de sessão
const session = require('express-session') // indentificar navegador cliente por cookies
const MongoStore = require('connect-mongo')//(session)  //sessoes salvas no banco dados
const flash = require('connect-flash') // mensagens autodestrutivas // so funciona com sessao

const sessionOptions = session({
    secret: 'askodjiyfdygdlm', // chave secreta para assinar cookies de sessão
    store: MongoStore.create({ mongoUrl: process.env.CONNECTIONSTRING }), // armazena sessões no MongoDB
    resave: false, // não salva sessão se não for modificada
    saveUninitialized: true, // salva sessões novas mesmo se não estiverem modificadas
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 * 7, // duração do cookie de sessão (7 dias)
        httpOnly: true // impede acesso ao cookie via JavaScript
    }
})

app.use(sessionOptions) // aplica as opções de sessão configuradas
app.use(flash()) // ativa o uso de flash messages

////
// sessionConfig.js
import session from 'express-session'                // identificar navegador cliente por cookies
import MongoStore from 'connect-mongo'               // sessões salvas no banco de dados
import flash from 'connect-flash'                    // mensagens autodestrutivas (só funciona com sessão)

export const sessionOptions2 = session({
    secret: 'askodjiyfdygdlm',                         // chave secreta para assinar cookies de sessão
    store: MongoStore.create({ mongoUrl: process.env.CONNECTIONSTRING }),  // armazena sessões no MongoDB
    resave: false,                                     // não salva sessão se não for modificada
    saveUninitialized: true,                           // salva sessões novas mesmo sem modificações
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 * 7,                 // duração do cookie de sessão (7 dias)
    httpOnly: true                                   // impede acesso ao cookie via JavaScript
  }
})

app.use(sessionOptions2) // aplica as opções de sessão configuradas
app.use(flash()) // ativa o uso de flash messages





////



exports.session1 = (req, res) => {
    req.session = { nome: 'Rian', logado: true }  // vai ficar por 7 dias até espirar
}
exports.flashtest = (req, res) => {
    req.flash('sucess', 'logado')
    req.flash('not sucess', 'nao logado')
    req.flash('sucess', 'logado')
}
exports.flash1 = (req, res) => {
console.log(req.flash('error'), req.flash('sucess'), req.flash('info'))
}

exports.middlewareGlobal = (req, res, next) => {
    // Adiciona as mensagens de erro armazenadas na sessão (flash) à resposta local
    res.locals.errors = req.flash('errors')
    // Adiciona as mensagens de sucesso armazenadas na sessão (flash) à resposta local
    res.locals.success = req.flash('success')
    // Adiciona o usuário da sessão (se houver) à resposta local
    res.locals.user = req.session.user
    // Passa o controle para o próximo middleware ou rota
    next()
}






// login
// Login com Sessions
exports.login = async(req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
   if (!user) {
      req.flash('error', 'Usuário não encontrado');
      return res.status(400).json({ error: 'User not found' });
    }

    // compara a senha
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      req.flash('error', 'Senha incorreta');
      return res.status(400).json({ error: 'Invalid password' });
    }

    // salva na sessão
    req.session.user = { id: user._id, email: user.email };

    req.flash('success', 'Login realizado com sucesso!');
    res.status(200).json({ message: 'Login successfully', user: req.session.user });
} catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// midddleware
export default function sessionAuth(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ message: 'Não autenticado (session)' });
  }
  next();
}

// routes
import sessionAuth from '../middlewares/sessionAuth.js'

route.get('/profile', sessionAuth, (req, res) => {
  res.json({ user: req.session.user })
})




// sessions
const express = require('express');
const session = require('express-session');

const app = express();

app.use(session({
  secret: 'mySecretKey', // used to sign the session ID
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 60000 } // 1 min
}));

app.get('/', (req, res) => {
  if (req.session.views) {
    req.session.views++;
    res.send(`Views: ${req.session.views}`);
  } else {
    req.session.views = 1;
    res.send('Welcome! First visit.');
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));
