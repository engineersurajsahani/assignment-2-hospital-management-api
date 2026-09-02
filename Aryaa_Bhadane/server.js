const express = require('express');
const session = require('express-session');
const passport = require('passport');
require('dotenv').config();

const connectDB = require('./config/db');
const loggerMiddleware = require('./middleware/logger');
const authRoutes = require('./routes/authRoutes');
const hospitalRoutes = require('./routes/hospitalRoutes');

// Connect to MongoDB
connectDB();

// Passport config
require('./config/passport')(passport);

const app = express();
const PORT = process.env.PORT || 3000;

// Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Express Session Middleware
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'secret',
    resave: false,
    saveUninitialized: false
  })
);

// Passport Middleware
app.use(passport.initialize());
app.use(passport.session());

// Request Logging Middleware (applied globally)
app.use(loggerMiddleware);

// Welcome Route
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Welcome to Hospital APIs' });
});

// Mount Routes
app.use('/', authRoutes);
app.use('/hospitals', hospitalRoutes);

// Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(`[Error] ${err.message}`);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: err.message || 'Internal Server Error'
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;
