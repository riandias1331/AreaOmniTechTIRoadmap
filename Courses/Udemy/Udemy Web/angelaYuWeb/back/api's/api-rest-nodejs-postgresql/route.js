import express from 'express';
const route = express.Router();

import { getAllUsers, createUser, getUserById, updateUser, deleteUser } from './controller.js';
import e from 'express';

route.get('/users', getAllUsers)

export default route;