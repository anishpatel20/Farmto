const express = require("express");
const router = express.Router();

const {
    createOrder,
    getMyOrders,
    getOrderById,
    cancelOrder,
    getSellerOrders,
    updateOrderStatus,
} = require("../controller/orderController");

const { protect } = require("../middleware/authMiddleware");

// Place a new order
router.post("/", protect, createOrder);

// Get logged-in user's orders
router.get("/", protect, getMyOrders);

// Seller - get incoming orders
router.get("/seller", protect, getSellerOrders);


// Seller - update order status
router.patch(
    "/seller/:id/status",
    protect,
    updateOrderStatus
);


// Get single order
router.get("/:id", protect, getOrderById);

// Cancel order
router.patch("/:id/cancel", protect, cancelOrder);



module.exports = router;