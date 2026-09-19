import express from 'express';
const router = express.Router();
import { getAllUsers, createUser, getUserById, updateUser, deleteUser, deleteAll} from '../controllers/userControllers.js';
import { getAllUsersPrisma, createUserPrisma, getUserByIdPrisma, updateUserPrisma, deleteUserPrisma, deleteAllPrisma} from '../controllers/userController.prisma.js';
import * as auth from '../middlewares/auth.js';
import validator from '../utils/validator.js';

// Postgres
    // |Private Routes - Require Authentication
    router.get('/users', auth.authMiddleware, getAllUsers);
    router.get('/users/:id',  auth.authMiddleware, getUserById);
    router.put('/users/:id',  auth.authMiddleware, updateUser);
    router.delete('/users/:id',  auth.authMiddleware, deleteUser); 
    router.delete('/users',  auth.authMiddleware, deleteAll);  

    // |Public Routes - No Authentication Required
    router.post('/users', validator, createUser);
// Prisma
    // |Private Routes - Require Authentication
    router.get('/users-prisma', getAllUsersPrisma);
    router.get('/users-prisma/:id', getUserByIdPrisma);
    router.put('/users-prisma/:id', updateUserPrisma);
    router.delete('/users-prisma/:id', deleteUserPrisma); 
    router.delete('/users-prisma', deleteAllPrisma);  

    // |Public Routes - No Authentication Required
    router.post('/users-prisma', validator, createUserPrisma);

export default router;