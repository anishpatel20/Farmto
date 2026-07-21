const mongoose = require("mongoose");
const mongo_url = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/farmto";



async function connectDB() {
    try {
        await mongoose.connect(mongo_url);
        console.log("Database connection successful");
    } 
    catch (err) {
        console.error("Database connection failed:", err.message);
    }
}

module.exports = connectDB;
