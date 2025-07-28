const express = require('express')
const route = express.Router()

const controllers = "require('../controllers/OneController.js')"
const Midleware = "require('../middlwares/OneMiddleware.js')"


route.get('/users', controllers.getusers)
route.post('/users', controllers.createUser)
route.update('/users/:id', controllers.updateUser)
route.delete('/users/:id', controllers.deletedUser)


module.exports = route