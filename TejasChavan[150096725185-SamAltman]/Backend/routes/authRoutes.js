const express = require("express");
const router = express.Router();

const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Register
router.post("/register", (req, res) => {
  const { username, email, password } = req.body;

  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) {
      return res.status(500).send(err);
    }

    const user = new User({
      username: username,
      email: email,
      password: hashedPassword,
    });

    user
      .save()
      .then(() => {
        res.status(201).send("User registered successfully");
      })
      .catch((err) => {
        res.status(500).send(err);
      });
  });
});

// Login
router.post("/login", (req, res) => {
  User.findOne({ username: req.body.username })
    .then((user) => {
      if (!user) {
        return res.status(401).send("Invalid username or password");
      }

      bcrypt.compare(req.body.password, user.password, (err, result) => {
        if (result) {
          res.send("Login successful");
        } else {
          res.status(401).send("Invalid username or password");
        }
      });
    })
    .catch((err) => {
      res.status(500).send(err);
    });
});

module.exports = router;
