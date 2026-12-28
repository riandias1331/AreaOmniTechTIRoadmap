const express = require('express');
const port = 3000;
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const mongoose = require('mongoose');
mongoose.connect('')
    .then(() => {
        console.log('MongoDB connection successful');
        app.emit('DataBase')
    })
    .catch(err => console.error('MongoDB connection error:', err));
    
    
app.on('dataBase', () => {
    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
})