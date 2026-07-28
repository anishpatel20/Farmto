const express = require("express");

const router = express.Router();

const {
    addToCart,
    getCart,
    updateCartQuantity,
    removeFromCart
} = require("../controller/cartController");

const { protect } = require("../middleware/authMiddleware");

// Add Product
router.post(
    "/add/:productId",
    protect,
    addToCart
);

// Get Cart
router.get(
    "/",
    protect,
    getCart
);

// Update Quantity
router.put(
    "/update/:productId",
    protect,
    updateCartQuantity
);

// Remove Item
router.delete(
    "/remove/:productId",
    protect,
    removeFromCart
);

module.exports = router;