const express = require('express')
const routes = express.Router();

routes.get('/', async (req, res) => {
    return res.render('home')
})

routes.get('/login', async (req, res) => {
    return res.render('login')
});

routes.get('/register', async (req, res) => {
    return res.render('register')
});

module.exports = routes;