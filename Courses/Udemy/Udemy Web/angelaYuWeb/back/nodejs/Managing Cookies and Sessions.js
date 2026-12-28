const express = require('express');
const session = require('express-session');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;

const app = express();

app.use(express.urlencoded({ extended: false }));

// Configuração da sessão
app.use(session({
    secret: 'segredo',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // true só com HTTPS
}));

// Inicializa Passport
app.use(passport.initialize());
app.use(passport.session());

// Estratégia local de autenticação
passport.use(new LocalStrategy((username, password, done) => {
    if (username === 'admin' && password === '123') {
        return done(null, { id: 1, username: 'admin' });
    }
    return done(null, false);
}));

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser((id, done) => done(null, { id, username: 'admin' }));

// Rotas
app.post('/login', passport.authenticate('local', {
    successRedirect: '/sucesso',
    failureRedirect: '/falha'
}));

app.get('/sucesso', (req, res) => res.send('Logado!'));
app.get('/falha', (req, res) => res.send('Falha no login'));

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));