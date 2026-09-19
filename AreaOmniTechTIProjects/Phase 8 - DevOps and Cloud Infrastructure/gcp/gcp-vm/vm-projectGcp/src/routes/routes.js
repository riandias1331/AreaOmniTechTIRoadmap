import express from 'express';
const route = express.Router();

import { createUser, getUsers, updateUser, deleteUser, getUserById, deleteAllUsers } from '../controllers/controller.js';

route.get('/users/', getUsers);
route.get('/users/:id', getUserById);
route.delete('/users/all', deleteAllUsers);
route.post('/users/', createUser);
route.put('/users/:id', updateUser);
route.delete('/users/:id', deleteUser);

export default route;