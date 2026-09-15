// import express, { Express, Request, Response } from 'express';
// import cors from 'cors';
// import mongoose from 'mongoose';
// import dotenv from 'dotenv';
// import pool, { connectMongo, testPgConnection, closePool } from './config/db';
// import path from 'node:path';
// import authRoutes from "./routes/authRoutes";
// import userRoutes from "./routes/userRoutes";
// import createUserTable from './data/createUserTable';         (fica aqui?)
// // import errorHandler from './middlewares/errorHandler' (fica aqui?)
// // import axios from "axios"

// // ==============================================
// //  Configuring environment variables
// // ==============================================
// dotenv.config();
// const app: Express = express();
// const PORT = process.env.PORT ? Number(process.env.PORT) : 5000;


// // ==============================================
// // Middlewares
// // ==============================================

// app.use(cors({
//     origin: '*',
//     methods: ['GET', 'POST', 'PUT', 'DELETE'],
//     allowedHeaders: ['Content-Type', 'Authorization']
// }));
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // ==============================================
// // Serve static files (if needed)
// // ==============================================

// app.set('views', path.resolve(__dirname, 'views'));
// app.set('view engine', 'ejs');

// // ==============================================
// // Routes
// // ==============================================


// app.get('/', (req: Request, res: Response) => {
//     // Agora usamos .render em vez de .send
//     // O primeiro parâmetro é o nome do arquivo (sem o .ejs)
//     // O segundo é um objeto com dados que você quer passar para o HTML
//     res.render('index', { title: 'Mert-Frontend' });
// });

// // ==============================================
// // DataBases
// // ==============================================
// (async () => {
//     await connectMongo();        // MongoDB
//     await testPgConnection();    // PostgreSQL (nome corrigido!)
//     console.log('✅ Todos bancos conectados!');
// })();

// // HEALTH CHECK
// app.get('/health', async (req, res) => {
//     const pgStatus = await testPgConnection().catch(() => null);
//     res.json({
//         status: 'ok',
//         postgres: pgStatus ? 'connected' : 'error',
//         mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'error'
//     });
// });

// // GRACEFUL SHUTDOWN
// process.on('SIGTERM', async () => {
//     await closePool();
//     await mongoose.disconnect();
//     process.exit(0);
// });

// // ==============================================
// // Start Server
// // ==============================================
// app.listen(PORT, '0.0.0.0', () => {
//     console.log(`🚀 Server rodando na porta ${PORT}`);
//     console.log(`🔗 Local: http://localhost:${PORT}`);
// }); 


































