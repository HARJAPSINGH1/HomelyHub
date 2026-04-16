const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate"); // EJS Mate is a layout engine that adds reusable layouts and partial support to EJS templates in Express apps.
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const MongoStore = require('connect-mongo').default;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const listingRouter = require("./routes/listing.js")
const reviewRouter = require("./routes/review.js")
const userRouter = require("./routes/user.js");

// const MONGO_URL = "mongodb://127.0.0.1:27017/HomelyHub";

const dbUrl = process.env.ATLASDB_URL;

main()
    .then(res => {console.log("Connection Successful")})
    .catch(err => {console.log(err)})

async function main() {
    // await mongoose.connect(MONGO_URL);
    await mongoose.connect(dbUrl);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate); // Register ejs-mate as the template engine for .ejs files
app.use(express.static(path.join(__dirname,"/public")));

const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600,
});

store.on("error", () => {
    console.log("Error in Mongo Session store", err);
})

const sessionOptions = {
    store,
    secret: process.env.SECRET, // secret key used to sign/encrypt session ID for security
    resave: false, // prevents session from being saved again if it hasn’t been modified
    saveUninitialized: true, // saves new (empty) sessions to the store
    cookie: {
        expires: Date.now() * 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    }
};

// app.get("/",(req,res) => {
//     res.send("Hi, I am root");
// });

app.use(session(sessionOptions)); // sets up session middleware to store user session data
app.use(flash()); // enables flash messages (temporary messages stored in session, e.g., success/error alerts)

// pnkdf2 hashing algo implemented
app.use(passport.initialize()); // initializes Passport.js for handling authentication
app.use(passport.session()); // integrates Passport with session to persist user login state across requests
passport.use(new LocalStrategy(User.authenticate())); // Uses Passport's LocalStrategy with User.authenticate() to validate username/password during login.
passport.serializeUser(User.serializeUser()); // Stores authenticated user's ID in session.
passport.deserializeUser(User.deserializeUser()); // Retrieves user details from ID stored in session.

app.use((req,res,next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

// app.get('/demouser', async (req,res) => {
//     let fakeUser = new User({
//         email: "student@gmail.com",
//         username: "Student"
//     });

//     let registeredUser = await User.register(fakeUser,"helloworld");
//     res.send(registeredUser);
// });

app.use("/listings",listingRouter);
app.use("/listings/:id/reviews",reviewRouter);
app.use("/",userRouter);


app.use((req,res,next) => {
    next(new ExpressError(404,"Page Not Found!"));
});

app.use((err,req,res,next) => {
    let{statusCode = 500,message = "Something went wrong!"} = err;
    res.status(statusCode).render("error.ejs",{err});
    // res.status(statusCode).send(message);
});

app.listen(8080,() => {
    console.log("Server is listening to port 8080");
});

// app.get("/testListing", async (req,res) => {
//     let sampleListing = new Listing({
//         title: "My New Villa",
//         description: "By the beach",
//         price: 1200,
//         loaction: "Calangute, Goa",
//         country: "India"
//     });

//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("Successful testing");
// })