require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000
const path = require('path')

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const routes = require('./routes');
app.use(routes);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));
// Define o diretório das views, se necessário:
// app.set('views', path.join(__dirname, 'views'));

const mongoose = require('mongoose');
mongoose.connect(process.env.DATABASE_URL)
    .then(() => {
        console.log('Connected to the database');
        app.emit('DataBase')
    })

app.on('DataBase', () => {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
})