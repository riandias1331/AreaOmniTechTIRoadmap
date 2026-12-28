// //npm i pg

// import client from 'pg';

// const db = new client ({
//     user: "username",
//     host: "localhost",
//     database: "database_name",
//     password: "password",
//     port: 5432,
// })

// db.connect()

// db.query('SELECT * FROM users', (err, res) => {
//     if (err) {
//         console.error('Error executing query', err.stack);
//     } else {
//         console.log('Query results:', res.rows);
//     }
//     db.end();
// });


////////////////////////////////////////////////////////////////////


//npm i pg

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