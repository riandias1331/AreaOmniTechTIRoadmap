import express from 'express';
const router = express.Router();

import { getUsersAll, getUserById, createUser, updateUser, deleteUser, deleteUsersAll } from '../controllers/user.mongoose.js';
import {  getUserPrisma, getUsersPrisma, createUserPrisma, updateUserPrisma, deletedUserPrisma, deletedUserAllPrisma } from '../controllers/user.prisma.js';
import * as auth from '../middlewares/auth.js';
import validateUser from '../utils/validator.js';

// Mongoose
    // Private
    router.get('/users',  getUsersAll);
    router.get('/users/:id', auth.authMiddleware, getUserById);
    router.put('/users/:id', updateUser);
    router.delete('/users/:id', deleteUser);
    router.delete('/users', deleteUsersAll); 

    // Public
    router.post('/users', validateUser, createUser);
    
 // Prisma
    // Private
    router.get('/users-prisma',  getUsersPrisma);
    router.get('/users-prisma/:id', auth.authMiddleware, getUserPrisma);
    router.put('/users-prisma/:id', updateUserPrisma);
    router.delete('/users-prisma/:id', deletedUserPrisma);
    router.delete('/users-prisma', deletedUserAllPrisma); 

    // Public
    router.post('/users-prisma', validateUser, createUserPrisma);
    // router.post('/users-prisma', validateUser, createUserPrisma);
    // router.post('/users-prisma', validateUser, createUserPrisma);


export default router;