const express = require("express"); // import express
const app = express(); // create express app
const users = require("./routes/user.js"); // import users router
const posts = require("./routes/post.js"); // import posts router
const cookieParser = require("cookie-parser");

app.use(cookieParser("secretcode"));

app.get("/setcookies",(req,res) => {
    res.cookie("greet","hello");
    res.cookie("madeIn","India");
    res.send("Sent you some cookies");
})

app.get("/", (req, res) => { // handle GET request on root "/"
    console.dir(req.cookies);
    res.send("this is root"); // send response
});

app.get("/greet",(req,res) => {
    let {name = "anonymous"} = req.cookies;
    res.send(`Hi ${name}`); 
})

app.get("/getsignedcookies", (req,res) => {
    res.cookie("made-In", "India", {signed: true});
    res.send("Signed cookie sent");
});

app.get("/verify", (req,res) => {
    console.log(req.signedCookies);
    res.send("Verified");
})

app.use("/users", users); // mount users router on "/users" path

app.use("/posts", posts); // mount posts router on "/posts" path

app.listen(3000, () => { // start server on port 3000
    console.log("Server is listening to port 3000"); // log message
});