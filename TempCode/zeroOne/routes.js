const express = require('express');
const route = express.Router();

const controller = require('./src/controllers/controller.js');

route.get('/users', controller.getUsers);
route.post('/users', controller.createUser);    
route.put('/users/:id', controller.updateUser);
route.delete('/users', controller.deleteUser);

module.exports = route;