// padrao mvc = models, views e controllers
require('dotenv').config() // carrega variáveis de ambiente a partir do arquivo .env
const express = require('express') // importa o framework Express para lidar com rotas e servidor
const port = process.env.PORT || 3333 // define a porta do servidor, usa 3333 se não houver no .env
const app = express() // cria uma instância do Express
const { default: mongoose } = require('mongoose') // importa mongoose para conectar com o banco de dados MongoDB

// Conexão ao banco de dados MongoDB usando a string de conexão do .env
mongoose.connect(process.env.CONNECTIONSTRING)
    .then(() => {
        console.log('DataBase Connected') // log de sucesso na conexão com o banco
        app.emit('dataBase') // emite um evento 'dataBase' quando a conexão é feita
    })
    .catch(e => console.log(e)) // loga erros de conexão

const session = require('express-session') // indentificar navegador cliente por cookies
const MongoStore = require('connect-mongo')//(session)  //sessoes salvas no banco dados
const flash = require('connect-flash') // mensagens autodestrutivas // so funciona com sessao
const routes = require('./routes') // rotas
const path = require('path') // caminhos
const helmet = require('helmet') // recomendaçao //ler documentaçao
const csrf = require('csurf') // csrf = tokens para formularios // obrigatorio //segurança
const { middlewareGlobal, checkcsrferror, csrMiddleware } = require('./src/middlewares/middleware')

app.use(helmet()) // usar helmet()

app.use(express.urlencoded({ extended: true })) // postar form para dentro da aplicaçao
app.use(express.json()) // parse de json
app.use(express.static(path.resolve(__dirname, 'public'))) // arquivos estáticos (img, css, js)

// Configuração de sessão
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

// Configuração de views e renderização de HTML com EJS
app.set('views', path.resolve(__dirname, 'src', 'views')) // define o caminho das views (arquivos que renderizam na tela)
app.set('view engine', 'ejs') // define o EJS como engine para renderizar HTML

// Proteção CSRF
app.use(csrf()) // ativa tokens CSRF para formulários

// Middlewares customizados
app.use(middlewareGlobal) // middleware global
app.use(checkcsrferror) // middleware para lidar com erros de CSRF
app.use(csrMiddleware) // middleware para configurar o token CSRF nas views

app.use(routes) // importa as rotas da aplicação

// Inicia o servidor após a conexão com o banco de dados em um evento personalizado chamado 'dataBase'
app.on('dataBase', () => {
    // Quando o evento 'dataBase' for emitido, o servidor começa a ouvir na porta especificada
    app.listen(port, () => {
        // Exibe no console uma mensagem informando que o servidor está rodando
        console.log('Server Is Running')
    });
});