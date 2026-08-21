require('dotenv').config();
const express = require('express');
const session = require('express-session');
const passport = require('passport');

const connectDB = require('./config/db');
const logger = require('./middleware/logger');
const authRoutes = require('./routes/authRoutes');
const hospitalRoutes = require('./routes/hospitalRoutes');

// Connect to MongoDB
connectDB();

const app = express();

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use(logger);

// Sessions (required for passport-local persistent login)
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'hospital_secret',
    resave: false,
    saveUninitialized: false,
  })
);

// Passport
require('./config/passport')(passport);
app.use(passport.initialize());
app.use(passport.session());

// Welcome route
app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'Welcome to Hospital APIs' });
});

// Routes
app.use('/', authRoutes); // /register, /login, /logout
app.use('/hospitals', hospitalRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Something went wrong', error: err.message });
});

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
