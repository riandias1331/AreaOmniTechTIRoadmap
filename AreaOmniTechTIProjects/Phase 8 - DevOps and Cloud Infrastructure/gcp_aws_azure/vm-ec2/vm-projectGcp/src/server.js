import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import routes from './routes/routes.js';
import cors from 'cors';
import path from 'path';

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Configurar EJS como template engine
app.set('view engine', 'ejs');
app.set('views', path.resolve('./src', 'views'));

// MongoDB connection   
mongoose.connect(process.env.DATABASE_URL)
    .then(() => {
        console.log("DataBase is connected")
        app.emit("DataBase")
    })
    .catch((error) => {
        console.log(error)
    })

// Routes
app.use(routes); 

// Default route (agora renderiza uma view EJS)
app.get('/', (req, res) => {
    res.render('index', { title: 'Dashboard VM' });
});

// Server
app.on("DataBase", () => {
    app.listen(port, () => {
        console.log(`Server is running in localhost:${port}`)
        console.log(`Access the dashboard at: http://localhost:${port}`)
    })
})

export default app;