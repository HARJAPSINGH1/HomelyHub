const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/HomelyHub";

main()
    .then(res => {console.log("Connection Successful")})
    .catch(err => {console.log(err)})

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    // Map over initData.data and return a new array where each object
    // keeps its existing properties and adds an 'owner' field with a fixed user ID
    initData.data = initData.data.map((obj) => ({
        ...obj, // spread existing object properties
        owner: "69da1cf6a48a010469311df9"
    }));
    await Listing.insertMany(initData.data);
    console.log("data was intitialized");
};

initDB();