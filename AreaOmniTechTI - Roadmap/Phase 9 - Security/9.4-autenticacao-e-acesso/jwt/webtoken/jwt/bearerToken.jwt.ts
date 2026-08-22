// npm i jsonwebtoken  /  npm i types/jsonwebtoken -D

// Auth.ts

// import { Request, Response, NextFunction } from 'express';
// import jwt from 'jsonwebtoken';

// interface AuthRequest extends Request {
//   user?: { id: string };
// }

// export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
//   const token = req.headers.authorization?.replace('Bearer ', '');

//   if (!token) {
//     return res.status(401).json({ message: 'Token not provided.' });
//   }

//   try {
//     const secret = process.env.JWT_SECRET as string;
//     const decoded = jwt.verify(token, secret) as { id: string };
//     req.user = decoded;
//     next();
//   } catch (error) {
//     res.status(403).json({ message: 'Invalid or expired token.' });
//   }
// };


// Controller Api rest mongo


// export const createUser = async (req: Request, res: Response) => {
//     try {
//         const { name, email, password } = req.body as { name: string; email: string; password: string };
//     if (!name || !email || !password) {
//       return res.status(400).json({ message: 'Name, email, and password are required' });
//     }

//     const user = await User.create({ name, email, password });

//     // Gera o token JWT
//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, { expiresIn: '1h' });

//     console.log('token:', token, user);
//     res.status(201).json({ message: 'User created successfully', token, user });
//     } catch (error) {
//         res.status(500).json({ message: (error as Error).message })
//     }
// }