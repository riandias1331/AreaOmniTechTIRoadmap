import express from 'express';
import cors from 'cors';
import { localPool, neonPool } from "./config/db.js";
import dotenv from 'dotenv';
import userRoutes from './routes/routes.js';
import createUserTable from './data/createUserTable.js'
import errorHandler from './middlewares/errorHandler.js'

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;


//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Error Handler
app.use(errorHandler)

// Database 
createUserTable()
app.get('/', async(req, res) => {
    const result = await localPool.query("SELECT current_database()")
    const result2 = await neonPool.query("SELECT current_database()")
    // res.send(`The database name is : ${result.rows[0].current_database}`)
    res.json({
        local: result.rows[0].current_database,
        neon: result2.rows[0].current_database
    });

})

//routes
app.use(userRoutes);

// Server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});