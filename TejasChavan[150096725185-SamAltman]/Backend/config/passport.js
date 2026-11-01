const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs");

const User = require("../../models/User");

passport.use(
  new LocalStrategy((username, password, done) => {
    User.findOne({ username: username })
      .then((user) => {
        if (!user) {
          return done(null, false);
        }

        bcrypt.compare(password, user.password, (err, result) => {
          if (err) {
            return done(err);
          }

          if (result) {
            return done(null, user);
          }

          return done(null, false);
        });
      })
      .catch((err) => {
        return done(err);
      });
  }),
);

module.exports = passport;
