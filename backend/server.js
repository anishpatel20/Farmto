const express = require("express");
const dotenv = require("dotenv");
const app = express();
const cors = require("cors");
const connectDB = require("./config/db.js");
const PORT = process.env.PORT || 5000;


//autentication route
const authRoutes = require("./routes/authRoutes");


dotenv.config();

// database connection
connectDB();

// middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);



app.get("/",(req,res)=>{
    res.send("Farmto Backend Running");
})


app.listen(PORT,(req,res)=>{
    console.log(`Server is running on ${PORT}`);
});
