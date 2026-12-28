    // const  { middlewareGlobal, checkCsrfError } = require('./src/middlewares/middlewares')// com o nome do middleware
    // app.use(middlewareGlobal, checkcsrferror)


function meuMiddlewares(req, res, next) {
    console.log()
    console.log('PASSEI NO MIDDLEWARE')
    console.log()
    next()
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

// Middleware para tratar erros relacionados ao CSRF (Cross-Site Request Forgery)
exports.checkcsrferror = (err, req, res, next) => {
    // Verifica se há um erro
    if (err) {
        // Se houver um erro, renderiza a página 404
        return res.render('404')
    }
    // Se não houver erro, passa o controle para o próximo middleware ou rota
    next()
}

// enviar para todas ás páginas um csrfToken
exports.crsfMiddleware = (req, res, next) => {
    res.local.crsfToken = req.crsfToken()
    next()
}