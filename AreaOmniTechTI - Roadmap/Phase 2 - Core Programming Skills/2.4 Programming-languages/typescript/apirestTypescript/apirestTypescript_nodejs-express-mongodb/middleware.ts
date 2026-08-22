// import { Request, Response, NextFunction } from 'express';

// // Middleware to log request details
// export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
//     console.log(`${req.method} ${req.url}`);
//     next();
// };

// // Middleware to handle errors
// export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
//     console.error(err.stack);
//     res.status(500).json({ message: 'Internal Server Error' });
// };

// // Middleware to check authentication (example)
// export const authenticate = (req: Request, res: Response, next: NextFunction) => {
//     const token = req.headers['authorization'];
//     if (!token) {
//         return res.status(401).json({ message: 'Unauthorized' });
//     }
//     // Add token verification logic here
//     next();
// };