const express = require("express"); // import express
const app = express(); // create express app
const users = require("./routes/user.js"); // import users router
const posts = require("./routes/post.js"); // import posts router
const session = require("express-session"); // middleware to manage user sessions by storing data on server and tracking users via session ID cookies
const flash = require("connect-flash"); // middleware for storing temporary flash messages in session (cleared after being displayed once)
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));

const sessionOptions = { // configuration object for session middleware
    secret: "mysupersecretstring", // secret key used to sign/encrypt session ID for security
    resave: false, // prevents session from being saved again if it hasn’t been modified
    saveUninitialized: true // saves new (empty) sessions to the store
};

app.use(session(sessionOptions)); // apply session middleware globally so every request gets access to req.session
app.use(flash());

app.use((req,res,next) => {
    res.locals.successMsg = req.flash("success");
    res.locals.errorMsg = req.flash("error");
    next();
})

// or above one also as below
// app.use(session({
//     secret: "mysupersecretstring",
//     resave: false,
//     saveUninitialized: true
// }));

app.get("/reqcount", (req, res) => { // route to track how many times a user has made this request using session
    if (req.session.count) { // check if session already has a count value
        req.session.count++; // increment count if it exists
    } else {
        req.session.count = 1; // initialize count to 1 for first request
    }
    res.send(`You sent a request ${req.session.count} times`); // send response showing request count
});

app.get("/test", (req,res) => {
    res.send("test succesful");
})

app.get("/register", (req, res) => { // route to register/store user's name in session via query params
    let { name = "anonymous" } = req.query; // extract 'name' from query string, default to "anonymous" if not provided
    req.session.name = name; // save the name in session so it persists across requests
    if(name === "anonymous"){
        req.flash("error","user not registered");
    }else{
        req.flash("success","user registered successfully!"); // key success and its value (is the temporary message to be displayed once, we register)
    }
    res.redirect("/hello"); // redirect user to /hello route after storing session data
});

app.get("/hello", (req, res) => { // route to greet user using session-stored name
    // res.send(`hello, ${req.session.name}`); // read name from session and send personalized response
    // res.locals is an object used to store variables that are available only during the current request-response cycle, commonly used to pass data (like user info or flash messages) to templates/views
    // res.locals.successMsg = req.flash("success"); // store flash messages of type "success" in res.locals so they are available in views for this request
    // res.locals.errorMsg = req.flash("error");
    // res.render("page.ejs", {name: req.session.name, msg: req.flash("success")}); // the msg will be displayed once when we register not everytime
    res.render("page.ejs", {name: req.session.name});
});

app.listen(3000, () => { // start server on port 3000
    console.log("Server is listening to port 3000"); // log message
});