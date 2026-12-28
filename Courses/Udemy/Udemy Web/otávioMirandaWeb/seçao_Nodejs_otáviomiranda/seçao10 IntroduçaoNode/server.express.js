const express = require('express')
const app = express()
const port = 3333

const mongoose = require('mongoose')
mongoose.connect(process.env.CONNECTIONSTRING)
.then(() => {
    console.log('Conectado ao banco de dados')
}).catch((e) => {
    console.log('Erro ao conectar no banco de dados', e)
})

const path = require('path')

app.use(express.urlencoded({extend: true}))
app.use(express.static(path.resolve(__dirname, 'UdemyNodejs', 'public'))) // conteúdos estáticos

// rotas
const route = require('../routers/routes.express')
app.use(route)

// views
// app.set('views', './UdemyNodejs/views') caminho relativo
app.set('views', path.resolve(__dirname, 'UdemyNodejs', 'views')) //caminho absoluto
app.set('view engine', 'ejs')

const middleware = require('../middlewares/middleware.express')
app.use(middleware.middlewareGlobal) // middleware global

const session = require('express-session') // indentificar navegador cliente por cookies
const MongoStore = require('connect-mongo')//(session)  //sessoes salvas no banco dados
const flash = require('connect-flash') // mensagens autodestrutivas // so funciona com sessao

const sessionOptions = session({ // config session
    secret: 'askodjiyfdygdlm',
    store: MongoStore.create({ mongoUrl: process.env.CONNECTIONSTRING }),
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 * 7,
        httpOnly: true
    }
})


app.use(sessionOptions)
app.use(flash())




app.listen(port, () => {
    console.log('Server is Running port: ', port)
})