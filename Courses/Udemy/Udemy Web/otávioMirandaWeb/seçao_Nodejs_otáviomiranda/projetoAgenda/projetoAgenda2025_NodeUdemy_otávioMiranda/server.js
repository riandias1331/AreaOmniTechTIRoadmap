// padrao mvc = models, views e controllers
require('dotenv').config() 
const express = require('express') 
const port = process.env.PORT || 3333 
const app = express() 
const mongoose= require('mongoose') 


// Database
mongoose.connect(process.env.DATABASE)
    .then(() => {
        console.log('DataBase Connected') 
        app.emit('dataBase') 
    })
    .catch(e => console.log(e))

const session = require('express-session') 
const MongoStore = require('connect-mongo')
const flash = require('connect-flash') 
const routes = require('./routes') 
const path = require('path') 
const helmet = require('helmet') 
const csrf = require('csurf') 
const { middlewareGlobal, checkcsrferror, csrMiddleware } = require('./src/middlewares/middleware')

app.use(helmet())

app.use(express.urlencoded({ extended: true })) 
app.use(express.json()) 
app.use(express.static(path.resolve(__dirname, 'public'))) 

// Configuração de sessão
const sessionOptions = session({
    secret: 'askodjiyfdygdlm',
    store: MongoStore.create({ mongoUrl: process.env.DATABASE }), 
    resave: false, // não salva sessão se não for modificada
    saveUninitialized: true, // salva sessões novas mesmo se não estiverem modificadas
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 * 7, // duração do cookie de sessão (7 dias)
        httpOnly: true // impede acesso ao cookie via JavaScript
    }
})

app.use(sessionOptions) 
app.use(flash()) 

// Configuração de views e renderização de HTML com EJS
app.set('views', path.resolve(__dirname, 'src', 'views')) // define o caminho das views (arquivos que renderizam na tela)
app.set('view engine', 'ejs') // define o EJS como engine para renderizar HTML

// Proteção CSRF
app.use(csrf()) 

// Middlewares customizados
app.use(middlewareGlobal) 
app.use(checkcsrferror) 
app.use(csrMiddleware) // middleware para configurar o token CSRF nas views

app.use(routes) 


app.on('dataBase', () => {
    app.listen(port, () => {
        console.log('Server Is Running')
    });
});