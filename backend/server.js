const dotenv = require("dotenv");
dotenv.config();

const app = require("./app");
const connectDB = require("./config/db.js");

const PORT = process.env.PORT || 5000;

// Database connection
connectDB();

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});