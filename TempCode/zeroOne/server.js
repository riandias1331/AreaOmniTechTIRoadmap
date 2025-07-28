const express = require('express')
const app = express()
const port = 3333

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const routes = require('./routes')
app.use(routes)

const mongoose = require('mongoose')
mongoose.connect('mongodb+srv://pereiradiasrian:galoucura@clustertest.1laqb.mongodb.net/testDatabaseRest?retryWrites=true&w=majority&appName=ClusterTest')
    .then(() => {
        app.emit('DataBaseConnected')
        console.log('Database connected successfully')
    })
    .catch(err => {
        console.error('Database connection error:', err)
    })

app.on('DataBaseConnected', () => {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`)
    })  
})