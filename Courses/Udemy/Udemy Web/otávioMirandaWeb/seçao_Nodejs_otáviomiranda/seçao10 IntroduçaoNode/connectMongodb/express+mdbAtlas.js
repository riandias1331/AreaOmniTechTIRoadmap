// arquivo .env
PORT=3333
CONNECTION_STRING = 'mongodb+srv://pereiradiasrian:<password>@starwarsapi.ujmbcjn.mongodb.net/NAMEDATABASE?retryWrites=true&w=majority&appName=starwarsapi'


// server
const moongose = require('moongose')
const port = process.env.PORT || 3333
require('dotenv').config()

moongose.connect( process.env.CONNECTION_STRING, {useNewUrlParser: true, useUnifiedTopoly: true })
    .then(() => {
        // console.log('connecting in database')
        app.emit('Connected')
    })   // ou .then(() => console.log('Connected'))
    .catch((e) => console.log(e))

app.on('', () => {
    app.listen(port, () => {
        console.log('server is connected in port: ')
    })
})


// models                                                      <senha>
// HomeModels                                                      <senha>
const moongose = require('moongose')   
const homeSchema = new moongose.Schema ({
    titulo: {type: String, required: true},
    data: { type: Date, required: true },
    descriçao: { String } 
}) 

const homeModel = moongose.model('Home', homeSchema)

class Home {

}

module.exports = Home

// 
    const homeController = require('../models/express+mdbAtlas')
    homeModel.create({
        titulo: 'Titulo',
        data: '',
        descriçao: '{ curso nodejs udemy}' 
    })
        .then(dados => console.log(dados))
        .cath((e) => console.log(e))