const homeModel = require('../models/HomeModel')


exports.index = (req, res) => {
    res.render('index', { title: 'Página Inicial' })
}

exports.create = async (req, res) => {
    const Postman = req.body
    const newUser = await homeModel.create(Postman)//
        .then(dados => console.log(dados))
        .catch(e => console.log(e))
    return res.status(201).json(newUser)

}


exports.paginaPost = (req, res) => {
    res.send(req.body)
    return
}


exports.contatos = (req, res) => {
    res.render('contatos', { title: 'Página Contatos' });
}

exports.sobre = (req, res) => {
    res.render('sobre', { title: 'Página Sobre' });
}