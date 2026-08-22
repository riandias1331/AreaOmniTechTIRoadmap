const express = require('express')
const app = express()
const port = 3333
const cors = require('cors')
const corsOptions = {
    origin: ['http://localhost:5173'],
}

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors(corsOptions))


const mongoose = require('mongoose')    
mongoose.connect('mongodb+srv://pereiradiasrian:galoucura@cluster0.lw63lm9.mongodb.net/connectReact+Nodejs?retryWrites=true&w=majority&appName=Cluster0')
    .then(() => {
        console.log('MongoDB connected')
        app.emit('DataBase')
    })
    .catch(err => {
        console.error('MongoDB connection error:', err)
    })  

const routes = require('./routes')
app.use(routes)

app.on('DataBase', () => {
    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`)
    })
})
