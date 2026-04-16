const Listing = require("./models/listing");
const Review = require("./models/review");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema , reviewSchema} = require("./schema.js");

// Passport helper: checks if user is authenticated (session contains a valid logged-in user)
module.exports.isLoggedIn = (req,res,next) => {
    if(!req.isAuthenticated()){
        // req.session.redirectUrl = req.originalUrl; // Store the original URL user was trying to access (for redirect after login)
        // req.session.redirectUrl = req.get("Referer");
        if (req.method === "GET") {
            // If it's a GET request, store req.originalUrl because user is trying to access a page directly and should be redirected back to the same page after login
            req.session.redirectUrl = req.originalUrl;
        } else {
            // If it's a non-GET request (POST/DELETE/etc.), store req.get("Referer") because action routes can't be revisited via GET, so we redirect back to the page where the action was triggered
            req.session.redirectUrl = req.get("Referer") || "/";
        }
        req.flash("error", "You must be logged in");
        return res.redirect("/login");
    };
    next();
};

// Middleware to retrieve saved redirect URL from session
module.exports.saveRedirectUrl = (req,res,next) => {
    if(req.session.redirectUrl){ // Check if redirect URL exists in session
        res.locals.redirectUrl = req.session.redirectUrl; // Make redirect URL available to views/routes via res.locals
    };
    next();
};

module.exports.isOwner = async(req,res,next) => {
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner._id.equals(res.locals.currUser._id)){
        req.flash("error","You are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    };

    next();
};

// Middleware to validate listing data before saving/updating
module.exports.validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body); // Validate request body using Joi schema
    if (error) {// If validation error exists
        let errMsg = error.details.map((el) => el.message).join(","); // Extract all error messages and join them into a single string
        throw new ExpressError(400, errMsg); // Throw custom error with status code 400 (Bad Request)
    } else {
        next(); // If no error, move to next middleware/route handler
    }
};

// Middleware to validate review data before saving
module.exports.validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body); // Validate request body using Joi review schema
    if (error) { // If validation error exists
        let errMsg = error.details.map((el) => el.message).join(","); // Convert multiple Joi errors into a readable string
        throw new ExpressError(400, errMsg);// Throw custom error with status 400
    } else {
        next(); // If validation passes, continue request flow
    }
};

module.exports.isReviewAuthor = async(req,res,next) => {
    let {id, reviewId} = req.params;
    let review = await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error","You are not the author of this review");
        return res.redirect(`/listings/${id}`);
    };

    next();
};