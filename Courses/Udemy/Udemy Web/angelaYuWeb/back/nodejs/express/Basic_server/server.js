const exp = require('constants');
const express = require('express');
const app = express();
const port = 3333

const path = require('path')

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Middleware para servir arquivos estáticos (CSS, JS, imagens, etc.)
app.use(express.static(path.join(__dirname, 'views')));



app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'login.html')); // Renderiza o arquivo login.html
})
app.get('/api', (req, res) => {
    res.send('Hello World !')
})
app.post('/api', (req, res) => {
    const users = req.body.users
    res.json(users)
})
app.put('/api', (req, res) => {
    const users = req.body.users
    res.json(users)
})
app.delete('/api', (req, res) => {
    const users = req.body.users
    res.json(users)
})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})