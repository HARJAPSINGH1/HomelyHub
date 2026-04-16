const express = require("express"); // import express
const router = express.Router(); // create router object

router.get("/", (req, res) => { // GET /users
    res.send("get for users"); // send response
});

router.post("/:id", (req, res) => { // POST /users/:id (dynamic id)
    res.send("post for users"); // send response
});

module.exports = router; // export router