const User = require('../models/user');

async function adminDashboard(req, res) {
    const users = await User.find({});
    return res.render("dashboard-admin", {users});
}

async function deleteUser(req, res) {
    const id = req.params.id;
    await User.findByIdAndDelete(id);
    return res.redirect("/api/admin/users");
}

module.exports = {
    adminDashboard,
    deleteUser
}