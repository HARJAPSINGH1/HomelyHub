const express = require("express");
const router = express.Router(); // Creates a modular router instance to define route handlers separately from the main app
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/user.js");

router.route("/signup")
    .get(userController.renderSignupForm)
    .post(wrapAsync(userController.signup)
    );

router.route("/login")
    .get(userController.renderLoginForm)
    .post(
    saveRedirectUrl, // Middleware to retrieve saved redirect URL from session
    // Route: authenticates user with Passport, flashes success, and redirects to saved URL or default homepage
    passport.authenticate('local', { 
        failureRedirect: '/login', 
        failureFlash: true,
    }), userController.login
    );

router.get("/logout", userController.logout);

module.exports = router;