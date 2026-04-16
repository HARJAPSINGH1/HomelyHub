const express = require("express"); // import express
const router = express.Router(); // create router object

router.get("/", (req, res) => { // GET /posts
    res.send("get for posts"); // send response
});

router.post("/:id", (req, res) => { // POST /posts/:id (dynamic id)
    res.send("post for posts"); // send response
});

module.exports = router; // export router