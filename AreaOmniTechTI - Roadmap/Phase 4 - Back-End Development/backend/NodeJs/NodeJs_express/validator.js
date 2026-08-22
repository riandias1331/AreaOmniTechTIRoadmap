// joi

import joi from  'joi'

const userScheme = joi.object({
    name: joi.string().min(3).required(),
    email: joi.string().email().required(),
    password: joi.string().min(6).required()
})

const validateUser = (req, res, next) => {
    const { error } = userScheme.validate(req.body)
    if(error){
        return res.status(400).json({
            status: 400,
            message: error.details[0].message
        })
    }
    next()
}

export default validateUser


// zod
// import { z } from 'zod';

// const userSchema = z.object({
//     name: z.string().min(3, { message: "Name must be at least 3 characters long" }),
//     email: z.string().email({ message: "Invalid email address" }),
//     password: z.string().min(6, { message: "Password must be at least 6 characters long" })
// });
// export const validateUser = (req, res, next) => {
//     const result = userSchema.safeParse(req.body);
//     if (!result.success) {
//         const errorMessages = result.error.errors.map(err => err.message).join(", ");
//         return res.status(400).json({ status: 400, message: errorMessages });
//     }
//     next();
// };

// jwt
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();  

const jwt_secret = process.env.JWT_SECRET;

// Gera o token JWT     vai deixar o id no token               token expira em: 1m, 1hr 1d....
const generateToken = (user) => {
    return jwt.sign({ id: user.id }, jwt_secret, { expiresIn: "1h" });
};

// Valida o token JWT
export const auth = (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) {
        return res.status(401).json({ message: "Token not provided." });
    }
    try {
        const decoded = jwt.verify(token, jwt_secret);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ message: "Invalid or expired token." });
    }   
};
// Exemplo de uso na criação de usuário
// exports.createUser = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;  
//     const salt = await bcrypt.genSalt(10); // Gera um salt único para a senha.   
//     const hashPassword = await bcrypt.hash(password, salt); // Gera o hash da senha usando o salt.
//     const user = await prisma.user.create({
//       data: {
//         name,
        // email,
//         password: hashPassword,
//       },     

//     const token = generateToken(user); // Gera o token JWT
//     res.status(201).json({ message: 'User created successfully', token, user });
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

