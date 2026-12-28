const modelHome = require('../models/Mongodbmodel')

modelHome.create({
    titulo: 'titulo1',
    descriçao: 'aaaaaaaaa'
})
    .then(dados => console.log(dados))
    .catch((e) => console.log(e))

exports.index = (req, res) => {
    res.send(dados)
}