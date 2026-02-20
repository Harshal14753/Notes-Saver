const { getUser, setUser} = require('../services/auth')

function handleLogggedIn(req, res, next) {
    const token = req.cookies?.token;
    // console.log(req);
    req.user = null;

    if (!token) return res.redirect("/login");

    const user = getUser(token);
    req.user = user;
    next();
}

function handleRestrictTo(roles = []){
    return (req, res, next) => {
        console.log(req.user.role);
        console.log(roles);
        console.log(roles.includes(req.user.role));
        if(roles.includes[req.user.role]){
            console.log("Access Denied");
            return res.status(403).send("Access Denied");
        }
        next();
    }
}

module.exports = {
    handleLogggedIn,
    handleRestrictTo
}