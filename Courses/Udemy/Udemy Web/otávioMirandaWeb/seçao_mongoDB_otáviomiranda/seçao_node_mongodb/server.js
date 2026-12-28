require('dotenv').config()

const express = require('express')
const port = process.env.PORT || 3333
const app = express()

const routes = require('./routes')
const path = require('path')
const { middlewareGlobal } = require('./src/middlewares/middleware')

const { default: mongoose } = require('mongoose')

app.use(express.json())
app.use(express.urlencoded({ extends: true }))
app.use(express.static(path.resolve(__dirname, 'public')))

app.use(routes)
app.use(middlewareGlobal)


app.set('views', path.resolve(__dirname, 'src', 'views'))
app.set('view engine', 'ejs')



mongoose.connect(process.env.CONNECTIONSTRING)
    .then(() => {
        console.log('DataBase Connected')
        app.emit('dataBase')
    })
    .catch(e => console.log(e))


app.on('dataBase', () => {
    app.listen(port, () => {
        console.log('Server Is Running')
    })
})
