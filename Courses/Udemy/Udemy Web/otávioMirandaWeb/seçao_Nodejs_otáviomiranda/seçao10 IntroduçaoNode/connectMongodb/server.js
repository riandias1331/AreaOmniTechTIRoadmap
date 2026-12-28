require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT || 3333

const mongoose = require('mongoose')

const route = require('./routes.mdb.js')
app.use(route)

app.use(express.json())

// const connectionString = 'mongodb+srv://pereiradiasrian:galoucura@cluster0.lw63lm9.mongodb.net/connectMDBudemy?retryWrites=true&w=majority&appName=Cluster0'
const connectionString = process.env.CONNECTIONMDB
mongoose.connect(connectionString, {useNewUrlParser: true, useUnifiedTopology: true})
    .then(() => {
        console.log('Connected')
        app.emit('database')
    })
    .catch((e) => console.log(e))

    app.on('database', () => {
        app.listen(port, () => {
            console.log('running')
        })
    })
