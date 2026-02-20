const express = require('express')
const routes = express.Router()
const { adminDashboard, deleteUser } = require('../controllers/admin');

routes.get("/users", adminDashboard)

routes.delete("/user/:id", deleteUser)

module.exports = routes;