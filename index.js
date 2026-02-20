const express = require('express');
const app = express();
const { connectMongoDB } = require('./connect')
const path = require('path');
const { handleLogggedIn, handleRestrictTo} = require('./middleware/auth')
const cookieParser = require('cookie-parser');
const methodOverride = require('method-override');

const userRoutes = require('./routes/user')
const staticRoutes = require('./routes/staticRoutes')
const noteRoutes = require('./routes/note')
const adminRoutes = require('./routes/admin')

const PORT = 3000;

connectMongoDB('mongodb://localhost:27017/notes-saver').then(() => {
    console.log("MongoDB Connected");
});


app.use(express.urlencoded({ extended: false}));
app.use(express.json());
app.use(cookieParser());
app.use(methodOverride('_method')); 

app.use("/api/auth", userRoutes)
app.use("/", staticRoutes)
app.use("/api/notes", handleLogggedIn, noteRoutes)
app.use("/api/admin", handleLogggedIn, handleRestrictTo(['user']), adminRoutes)

app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));

app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT} `)
});
