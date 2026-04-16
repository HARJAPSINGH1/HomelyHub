// Import Joi library (used for data validation)
const Joi = require('joi');

// Export a validation schema for listings
module.exports.listingSchema = Joi.object({

    // Expect an object named "listing" in req.body
    listing: Joi.object({

        // Title must be a string and is required
        title: Joi.string().required(),

        // Description must be a string and is required
        description: Joi.string().required(),

        // Location must be a string and is required
        location: Joi.string().required(),

        // Country must be a string and is required
        country: Joi.string().required(),

        // Price must be a number, required, and >= 0
        price: Joi.number().required().min(0),

        // Image can be:
        // - a string (URL)
        // - empty string ""
        // - null
        // (not required)
        image: Joi.object({
            url: Joi.string().allow("", null)
        })

    })
    // The "listing" object itself is required
    .required(),

    lat: Joi.number().required(),
    lng: Joi.number().required(),
});

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment: Joi.string().required(),
    }).required()
})