const express = require("express");
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");

const app = express();


// ===============================
// CORS
// ===============================

app.use(
    cors({
        origin: [
            "http://localhost:5173",
            "https://delightful-torte-61b423.netlify.app"
        ],
        credentials: true
    })
);


// ===============================
// BODY PARSER
// ===============================

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


// ===============================
// SESSION
// ===============================

app.use(
    session({
        secret: process.env.SESSION_SECRET || "hospital-secret",

        resave: false,

        saveUninitialized: false,

        cookie: {
            httpOnly: true,
            secure: true,
            sameSite: "none"
        }
    })
);


// ===============================
// PASSPORT
// ===============================

app.use(passport.initialize());

app.use(passport.session());