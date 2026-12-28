import express from 'express'
import axios from 'axios'
import cors from 'cors'
const app = express()

app.use(express.static('public'))

import client from 'pg';

const db = new client ({
    user: "postgres",
    host: "localhost",
    database: "CurseAngelaWeb",
    password: "galoucura",
    port: 5432,
})

db.connect()

db.query('SELECT * FROM users', (err, res) => {
    if (err) {
        console.error('Error executing query', err.stack);
    } else {
        console.log('Query results:', res.rows);
    }
    db.end();
});

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})