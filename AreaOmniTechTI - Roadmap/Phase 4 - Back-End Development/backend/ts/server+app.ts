// App.ts
    // import dotenv from "dotenv";
    // import express from "express";
    // import cors from "cors";
    // import routes from "./routes/routes";
    // import errorHandler from "./middlewares/errorhandle";
    // import { connectDB } from "./config/db";

    // dotenv.config();
    // const app = express();

    // // Middlewares
    // app.use(express.urlencoded({ extended: true }));
    // app.use(express.json());
    // app.use(cors({
    // origin: "http://localhost:5173",
    // methods: ["GET", "POST", "PUT", "DELETE"],
    // allowedHeaders: ["Content-Type", "Authorization"]
    // }));

    // // Routes
    // app.use(routes);
    // app.use(errorHandler);

    // // Exporta app para o server usar
    // export default app;

    // // Inicia conexão com DB
    // connectDB();

// server.ts
    // import app from "./app";

    // const port = process.env.PORT || 5000;

    // app.listen(port, () => {
    // console.log(`🚀 Server is running at http://localhost:${port}`);
    // });