NEON_DB_URL='postgresql://neondb_owner:INJlZm2C1VaR@ep-green-pond-a5njdqwm-pooler.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require'

// config db
    // import pkg from 'pg';
    // import dotenv from 'dotenv';
    // dotenv.config();

    // const { Pool } = pkg;

    // // Pool para Postgres local
    // const localPool = new Pool({
    //     user: process.env.DB_USER,
    //     host: process.env.DB_HOST,
    //     database: process.env.DB_DATABASE,
    //     password: process.env.DB_PASSWORD,
    //     port: process.env.DB_PORT,
    // });

    // // Pool para Neon usando connectionString
    // const neonPool = new Pool({
    //     connectionString: process.env.NEON_DB_URL,
    //     ssl: { rejectUnauthorized: false }
    // });
    // localPool.on('connect', () => {
    //     console.log('Connected to the local Postgres database');
    // });

    // neonPool.on('connect', () => {
    //     console.log('Connected to the Neon database');
    // });

    // export { localPool, neonPool };

// Server.js
    import { localPool, neonPool } from "./config/db.js";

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


// model
    import bcrypt from "bcrypt";
    import { localPool, neonPool } from "../config/db.js";
    import jwt from "jsonwebtoken";
    const jwt_secret = process.env.JWT_SECRET;

    export const getAllUsersService = async () => {
        try {
            const result = await localPool.query("SELECT * FROM users");
            return result.rows;
        } catch (error) {
            console.error("Erro ao buscar todos os usuários:", error);
            throw error;
        }
    };

    export const getUserByIdService = async (id) => {
        try {
            const result = await localPool.query("SELECT * FROM users WHERE id = $1", [id]);
            return result.rows[0] || null;
        } catch (error) {
            console.error(`Erro ao buscar usuário com ID ${id}:`, error);
            throw error;
        }
    };

    export const createUserService = async (name, email, password) => {
    try {
            const hashedPassword = await bcrypt.hash(password, 10);
            const result = await localPool.query(
                "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
                [name, email, hashedPassword]
            );
            const result2 = await neonPool.query(
                "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
                [name, email, hashedPassword]
            );
            // return result.rows[0];
            const user = result.rows[0];

            const token = jwt.sign({ id: user.id }, jwt_secret, { expiresIn: "1h" });

            console.log('Token: ', token);
            return { token, user: { id: user.id, name: user.name, email: user.email } };
        } catch (error) {
            console.error("Erro ao criar usuário:", error);
            throw error;
        }
    };

    export const updateUserService = async (id, name, email) => {
        try {
            const result = await localPool.query(
                "UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *",
                [name, email, id]
            );
            return result.rows[0] || null;
        } catch (error) {
            console.error(`Erro ao atualizar usuário com ID ${id}:`, error);
            throw error;
        }
    };

    export const deleteUserService = async (id) => {
        try {
            const result = await localPool.query(
                "DELETE FROM users WHERE id = $1 RETURNING *",
                [id]
            );
            return result.rows[0] || null;
        } catch (error) {
            console.error(`Erro ao deletar usuário com ID ${id}:`, error);
            throw error;
        }
    };

    export const deleteUserAllService = async () => {
        try {
            if (process.env.NODE_ENV === 'production') {
                throw new Error("Operation not allowed in production");
            }

            const result = await localPool.query("DELETE FROM users RETURNING *");
            const result2 = await neonPool.query("DELETE FROM users RETURNING *");

            return {
                count: result.rowCount,
                users: result.rows,
            };
        } catch (error) {
            console.error("Erro ao deletar todos os usuários:", error);
            throw error;
        }
    };
