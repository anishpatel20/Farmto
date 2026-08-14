const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

// Middleware
app.use(cookieParser());

app.use(
    cors({
        origin: [
            "http://localhost:5173",
            "https://farmto-osef-anishpatel5002-8893s-projects.vercel.app",
            "https://farmto-osef-beta.vercel.app",
        ],
        credentials: true,
    })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Routes
const authRoutes = require("./routes/authRoutes");
const freshProductRoutes = require("./routes/freshRoutes");
const wasteRoutes = require("./routes/wasteRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const cartRoutes = require("./routes/cartRoutes");
const userRoutes = require("./routes/userRoutes");
const orderRoutes = require("./routes/orderRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/fresh-products", freshProductRoutes);
app.use("/api/waste", wasteRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);

// Error handling
const errorMiddleware = require("./middleware/errorMiddleware");
app.use(errorMiddleware);

// Test/health route
app.get("/", (req, res) => {
    res.send("Farmto Backend Running");
});

module.exports = app;