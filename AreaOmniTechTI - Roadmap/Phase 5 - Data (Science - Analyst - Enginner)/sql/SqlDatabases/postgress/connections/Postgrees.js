const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

const pool = new Pool({
    user: 'your_username',
    host: 'localhost',
    database: 'your_database',
    password: 'your_password',
    port: 5432,
});

pool.connect((err, client, release) => {
    if (err) return console.error('Error acquiring client', err.stack);
    console.log('Connected to PostgreSQL database');
    release();
});

app.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.send(`Database time: ${result.rows[0].now}`);
    } catch (err) {
        res.status(500).send('Error querying the database');
    }
});

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));


//



// /models/db.js
    // js
    // Copy
    // Edit
    // const { Pool } = require('pg');

    // const pool = new Pool({
    //     user: 'your_username',
    //     host: 'localhost',
    //     database: 'your_database',
    //     password: 'your_password',
    //     port: 5432,
    // });

    // pool.connect((err, client, release) => {
    //     if (err) return console.error('Error acquiring client', err.stack);
    //     console.log('Connected to PostgreSQL database');
    //     release();
    // });

    // module.exports = pool;
// 📁 /controllers/exampleController.js

    // const pool = require('../models/db');

    // exports.getDatabaseTime = async (req, res) => {
    //     try {
    //         const result = await pool.query('SELECT NOW()');
    //         res.send(`Database time: ${result.rows[0].now}`);
    //     } catch (err) {
    //         res.status(500).send('Error querying the database');
    //     }
    // };
// 📁 /routes/exampleRoutes.js

    // const express = require('express');
    // const router = express.Router();
    // const controller = require('../controllers/exampleController');

    // router.get('/', controller.getDatabaseTime);

    // module.exports = router;
// 📄 app.js

    // const express = require('express');
    // const exampleRoutes = require('./routes/exampleRoutes');

    // const app = express();
    // const port = 3000;

    // app.use('/', exampleRoutes);

    // app.listen(port, () => {
    //     console.log(`Server is running on http://localhost:${port}`);
    // });