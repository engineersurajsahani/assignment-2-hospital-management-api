const express = require('express');
const session = require('express-session');
const passport = require('passport');
const path = require('path');

const connectDB = require('./config/db');
require('./config/passport')(passport);
const authRouter = require('./router/authRouter');
const hospitalRouter = require('./router/hospitalRouter');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

app.use(session({
    secret: process.env.SESSION_SECRET || 'hospital-secret-key',
    resave: false,
    saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());


app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Hospital API'
    });
});


// Routes
app.use('/', authRouter);
app.use('/hospitals', hospitalRouter);


// Start server only after DB is connected
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}).catch(err => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
});