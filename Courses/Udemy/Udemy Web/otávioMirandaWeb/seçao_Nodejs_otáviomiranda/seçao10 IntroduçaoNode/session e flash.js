// npm i express-session connect-mongo connect-flash


// O connect-flash é um middleware para o Express.js usado para armazenar mensagens 
// temporárias que são exibidas ao usuário na próxima requisição. Ele funciona bem com express-session.

// Para que serve?
// Exibir mensagens como:
// Sucesso ao logar.
// Erros ao cadastrar ou logar.
// Feedbacks de ações.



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