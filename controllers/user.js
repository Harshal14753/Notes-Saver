const User = require('../models/user')
const jwt = require('jsonwebtoken');
const { setUser } = require('../services/auth');

async function handleRegister(req, res){
    const { name, email, password} = req.body;
    console.log(req.body)
    await User.create({
        name, 
        email,
        password
    })
    res.redirect("/login");
}

async function handleLogin(req, res){
    const {email, password} = req.body
    console.log(email)
    console.log(password)
    const user = await User.findOne({email, password});
    console.log(user)
    if (!user){
        return res.render("login", {
        error: "Invalid Username or Password",
        });
    } 
    
    const token = setUser(user)
    console.log(token)
    res.cookie("token",token)
    return res.redirect("/api/notes");
}

module.exports = {
    handleRegister,
    handleLogin
}