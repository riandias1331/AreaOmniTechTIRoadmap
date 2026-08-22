const express = require('express')
const router = express.Router()

const controllers = require('./src/controllers/homeController')
const Middleware = require('./src/middlewares/middleware')

router.get('/users', controllers.getAll)
router.post('/users', controllers.create)

module.exports = router