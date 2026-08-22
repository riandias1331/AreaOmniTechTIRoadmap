// import dotenv from "dotenv"
// import express, { Express } from "express"
// import pool from './config/db'
// import createUserTable from './data/createUserTable'
// import routes from "./routes/routes"
// import cors from "cors"
// import errorHandler from './middlewares/errorHandler'

// dotenv.config()
// const app: Express = express()
// const port: string | number = process.env.PORT || 5000

// // Middlewares
// app.use(express.urlencoded({ extended: true }))
// app.use(express.json())
// app.use(cors({
//     origin: 'http://localhost:5173',
//     methods: ['GET', 'POST', 'PUT', 'DELETE'],
//     allowedHeaders: ['Content-Type', 'Authorization']
// }));

// // Routes
// app.use(routes)

// // Error Handler
// app.use(errorHandler)


// // Databse Postgres
// createUserTable()
// app.get('/test-error-pg', async(req, res) => {
//     const result = await pool.query("SELECT current_database()")
//     res.send(`The database name is : ${result.rows[0].current_database}`)
// })

// // Server
// app.on("DataBase", () => {
//     app.listen(port, () => {
//         console.log(`Server is running in localhost:${port}`)
//     })
// })