const express = require('express') 
const route = express.Router()
const homeController = require('./src/controllers/home.mdb.js')


route.get('/', homeController.index)


module.exports = route
