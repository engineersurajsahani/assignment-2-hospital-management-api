const bcrypt = require('bcryptjs');
const passport = require('passport');
const User = require('../models/User');

const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: 'Username, email and password are required'
            });
        }

        const existingUser = await User.findOne({
            $or: [
                { username },
                { email }
            ]
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'Username or email already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            username,
            email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: 'User registered successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Registration failed',
            error: error.message
        });
    }
};

const login = (req, res, next) => {
    passport.authenticate('local', (error, user, info) => {
        if (error) {
            return res.status(500).json({
                message: 'Login failed',
                error: error.message
            });
        }

        if (!user) {
            return res.status(401).json({
                message: info?.message || 'Invalid username or password'
            });
        }

        req.logIn(user, (loginError) => {
            if (loginError) {
                return res.status(500).json({
                    message: 'Login failed',
                    error: loginError.message
                });
            }

            res.status(200).json({
                message: 'Login successful',
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email
                }
            });
        });
    })(req, res, next);
};

const logout = (req, res, next) => {
    req.logout((error) => {
        if (error) {
            return next(error);
        }
        req.session.destroy((sessionError) => {
            if (sessionError) {
                return res.status(500).json({
                    message: 'Logout failed'
                });
            }
            res.clearCookie('connect.sid');

            res.status(200).json({
                message: 'Logout successful'
            });
        });
    });
};

module.exports = {
    register,
    login,
    logout
};
