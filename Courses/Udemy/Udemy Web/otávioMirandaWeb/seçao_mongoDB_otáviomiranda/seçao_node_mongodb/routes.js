const express = require('express')
const route = express.Router()
const homeController = require('./src/controllers/homeController4')

//
route.get('/', homeController.index)
route.post('/', homeController.create)

route.get('/contact',homeController.contatos)
route.post('/contact', homeController.paginaPost)

route.get('/about', homeController.sobre)



module.exports = route