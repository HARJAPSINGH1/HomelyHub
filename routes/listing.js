// Dotenv is a zero-dependency module that loads environment variables from a .env file into process.env
if(process.env.NODE_ENV != "production"){
    require('dotenv').config();
}

const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema , reviewSchema} = require("../schema.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
// Multer is a middleware for handling multipart/form-data,
// primarily used for uploading files such as images or documents.
// It processes incoming files and stores them (locally or in cloud storage).
const multer  = require('multer');
const {storage} = require("../cloudConfig.js")
const upload = multer({ storage });

const listingController = require("../controllers/listing.js");

router.route("/")
    .get(wrapAsync(listingController.index)) // index route
    .post( // create route
        isLoggedIn,
        upload.single('listing[image]'),
        validateListing, 
        wrapAsync(listingController.createListing)
    );
    // .post(upload.single('listing[image]'), (req,res,next) => {
    //     res.send(req.file);
    // });

// new route
router.get("/new", isLoggedIn, listingController.renderNewForm);

router.route("/:id")
    .get(wrapAsync(listingController.showListing)) // show route
    .put( // Update route
        isLoggedIn,
        isOwner,
        validateListing,
        upload.single('listing[image]'),
        // upload.any(),
        wrapAsync(listingController.updateListing))
    .delete( // Delete route
        isLoggedIn,
        isOwner, 
        wrapAsync(listingController.destroyListing)
    );

// Edit route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

module.exports = router;