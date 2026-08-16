const express = require("express");
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const passport = require("passport");

const router = express.Router();


// =========================
// REGISTER
// =========================

router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});


// =========================
// LOGIN
// =========================

router.post(
    "/login",
    passport.authenticate("local"),
    (req, res) => {

        res.status(200).json({
            message: "Login successful",
            user: {
                id: req.user._id,
                name: req.user.name,
                email: req.user.email
            }
        });
    }
);


// =========================
// PROFILE
// =========================

router.get("/profile", (req, res) => {

    if (!req.isAuthenticated()) {
        return res.status(401).json({
            message: "Not authenticated"
        });
    }

    res.status(200).json({
        message: "Profile accessed",
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email
        }
    });
});


// =========================
// LOGOUT
// =========================

router.post("/logout", (req, res, next) => {

    req.logout((err) => {

        if (err) {
            return next(err);
        }

        req.session.destroy((err) => {

            if (err) {
                return res.status(500).json({
                    message: "Logout failed"
                });
            }

            res.clearCookie("connect.sid");

            res.status(200).json({
                message: "Logout successful"
            });
        });
    });
});


module.exports = router;