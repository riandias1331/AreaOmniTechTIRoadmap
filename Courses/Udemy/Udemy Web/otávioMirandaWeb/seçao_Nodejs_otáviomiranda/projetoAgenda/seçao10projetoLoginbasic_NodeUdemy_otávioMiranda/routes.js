const express = require("express")
const route = express.Router()
const HomeController = require("./controllers/HomeController")
const LoginController = require("./controllers/LoginController")

route.get('/login', HomeController)

module.exports = route