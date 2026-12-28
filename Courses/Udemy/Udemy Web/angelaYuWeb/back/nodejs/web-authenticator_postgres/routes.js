// routes.js (or routes/index.js if you prefer that structure)
import { Router } from 'express'; // Import Router specifically from 'express'
import * as usersController from './src/controllers/usersController.js'; // Import all exports from controller
import * as authMiddleware from './src/middlewares/auth.js'; // Import all exports from middleware

const route = Router(); // Create an instance of Router

// User management routes
route.get('/users', usersController.getUsers);
route.post('/users', usersController.createUser);
route.put('/users', usersController.updateUser);
route.delete('/users', usersController.deleteUser);

// Authentication and page rendering routes
route.get('/login', usersController.loginPage);
route.get('/home', usersController.renderPage); // Assuming renderPage is in usersController
route.post('/register', usersController.createUser); // createUser for registration
route.post('/login', usersController.login);

// If you want to protect some routes with authMiddleware, here's how:
// Example:
// route.get('/protected-home', authMiddleware.requireAuth, usersController.renderPage);
// You would import specific middleware functions if you only need a few,
// or import the whole module as I did above if you'll use many of them.

export default route; // Export the configured router