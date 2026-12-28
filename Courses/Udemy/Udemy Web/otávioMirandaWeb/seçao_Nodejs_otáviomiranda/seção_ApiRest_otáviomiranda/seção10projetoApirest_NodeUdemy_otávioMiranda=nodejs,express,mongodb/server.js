require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT || 3333

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

const routes = require('./routes.js')
app.use(routes)

const mongoose = require('mongoose')
mongoose.connect(process.env.CONNECT)
    .then(() => {
        app.emit('DataBase')
    })

app.on('DataBase', () => {
    app.listen(port, () => {
        console.log('Server is Running')
    })
})