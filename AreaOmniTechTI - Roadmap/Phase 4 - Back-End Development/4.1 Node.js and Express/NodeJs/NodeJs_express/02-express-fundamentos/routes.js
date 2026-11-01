const express = require('express')
const route = express.Router()

const controllers = require('../controllers/OneController.js')
const Midleware = require('../middlwares/OneMiddleware.js')
const auth = require('../auth/auth.js')


// Middleware para todas as rotas
route.get('/users', controllers.getusers)
route.get('/users', Midleware, controllers.getusers)
route.post('/users', controllers.createUser)
route.update('/users/:id', controllers.updateUser)
route.delete('/users/:id', controllers.deletedUser)

// jwt
route.get('/jwt', auth.verifyToken)

route.get('/users', auth, controllers.getusers)
route.post('/users', auth, controllers.createUser)
route.update('/users/:id', auth, controllers.updateUser)
route.delete('/users/:id', auth, controllers.deletedUser)


module.exports = route