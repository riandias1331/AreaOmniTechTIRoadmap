const express = require('express');
const route = express.Router();

const controller = require('./src/controllers/usersController');
const authMiddleware = require('./src/middlewares/auth');

//
route.get('/users', controller.getUsers); 
route.post('/users', controller.createUser); 
route.put('/users', controller.updateUser); 
route.delete('/users', controller.deleteUser); 

//
route.get('/login', controller.loginPage); 
route.get('/home', controller.renderPage); 
route.post('/register', controller.createUser); 
route.post('/login', controller.login)

module.exports = route;