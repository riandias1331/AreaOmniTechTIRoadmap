const express = require('express')
const route = express.Router()
const controller = require('./src/controllers/UserController.js')

route.get('/users', controller.getUsers)
route.get('/users/:id', controller.getUser)
route.post('/users', controller.createUser)
route.put('/users', controller.updateUser)
route.delete('/users', controller.deleted)
route.delete('/users', controller.deletedUser)

module.exports = route