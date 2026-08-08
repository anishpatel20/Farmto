const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const app = express();
const cors = require("cors");
const connectDB = require("./config/db.js");
const PORT = process.env.PORT || 5000;

// store the JWT token 
const cookieParser = require("cookie-parser");
app.use(cookieParser()); // middleware

//autentication route
const authRoutes = require("./routes/authRoutes");
const freshProductRoutes = require("./routes/freshRoutes");
const wasteRoutes = require("./routes/wasteRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const cartRoutes = require("./routes/cartRoutes");
const userRoutes = require("./routes/userRoutes");
const orderRoutes = require("./routes/orderRoutes");

const errorMiddleware = require("./middleware/errorMiddleware");


// database connection
connectDB();

// middleware
app.use(cors({
    origin: ["http://localhost:5173",
        "https://farmto-osef-anishpatel5002-8893s-projects.vercel.app",
        "https://farmto-osef-beta.vercel.app"
    ],
    credentials: true,
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));


app.use("/api/auth", authRoutes);
app.use("/api/fresh-products",freshProductRoutes);
app.use("/api/waste",wasteRoutes);
app.use("/api/wishlist",wishlistRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
//Error Handling middleware
app.use(errorMiddleware);


app.get("/",(req,res)=>{
    res.send("Farmto Backend Running");
})


app.listen(PORT,(req,res)=>{
    console.log(`Server is running on ${PORT}`);
});
