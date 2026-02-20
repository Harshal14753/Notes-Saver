const express = require('express')
const routes = express.Router()
const { handleRegister, handleLogin } = require('../controllers/user')

routes.post('/register', handleRegister)

routes.post('/login', handleLogin)

module.exports = routes;