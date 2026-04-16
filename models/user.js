const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default; // Import default export of passport-local-mongoose (fixes CommonJS/ESM interop so plugin is a function)

// console.log(passportLocalMongoose);

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    },

    // passportLocalMongoose will automatically create hashed and salted password and username fields
    // also authentication methods
    // pnkdf2 hashing algo implemented
});

// Enhances schema with authentication fields and methods using passport-local-mongoose
userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);