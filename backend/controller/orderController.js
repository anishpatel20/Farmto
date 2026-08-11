const Order = require("../models/Order");
const Cart = require("../models/Cart");
const asyncHandler = require("../utils/errorHandling/asyncHandler");
const ApiError = require("../utils/errorHandling/ApiError");



// CREATE ORDER
module.exports.createOrder = asyncHandler(async (req, res) => {
    const buyerId = req.user._id;

    // Get buyer's cart
    const cart = await Cart.findOne({ user: buyerId }).populate(
        "items.product"
    );

    if (!cart || cart.items.length === 0) {
        throw new ApiError(400, "Cart is empty");
    }

    // Check if every product still exists
    for (const item of cart.items) {
        if (!item.product) {
            throw new ApiError(400, "One or more products are no longer available");
        }
    }

    // Create order items
    const orderItems = cart.items.map((item) => ({
        product: item.product._id,
        productName: item.product.productName,
        quantity: item.quantity,
        price: item.product.price,
    }));

    // Calculate total and includes tax, delivery fee, subtotal, total amount.
    const subtotal = orderItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
    const deliveryFee = subtotal > 0 ? 50 : 0;
    const tax = Math.round(subtotal * 0.05);
    const totalAmount = subtotal + deliveryFee + tax;


    // Get delivery address from user
    const user = req.user;

    if (
        !user.address ||
        !user.city ||
        !user.state ||
        !user.pincode
    ) {
        throw new ApiError(
            400,
            "Please complete your profile address before placing an order"
        );
    }

     for (const item of cart.items) {
        const newQty = item.product.quantity - item.quantity;
        item.product.quantity = newQty;
        if(newQty === 0)
        {
            item.product.status = "sold";
        }
        await item.product.save();
    }


    const order = await Order.create({
        buyer: buyerId,
        items: orderItems,
        
        subtotal,
        deliveryFee,
        tax,
        totalAmount,

        deliveryAddress: {
            address: user.address,
            city: user.city,
            state: user.state,
            pincode: user.pincode,
        },
    });


    // Clear cart after successful order
    cart.items = [];
    await cart.save();

    res.status(201).json({
        success: true,
        message: "Order placed successfully",
        order,
    });
});




// GET MY ORDERS

module.exports.getMyOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({
        buyer: req.user._id,
    })
        .populate("items.product", "productName images")
        .sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: orders.length,
        orders,
    });
});


// GET SINGLE ORDER

module.exports.getOrderById = asyncHandler(async (req, res) => {
    const order = await Order.findOne({
        _id: req.params.id,
        buyer: req.user._id,
    }).populate("items.product", "productName images");

    if (!order) {
        throw new ApiError(404, "Order not found");
    }

    res.status(200).json({
        success: true,
        order,
    });
});



// CANCEL ORDER
module.exports.cancelOrder = asyncHandler(async (req, res) => {
    const order = await Order.findOne({
        _id: req.params.id,
        buyer: req.user._id,
    });

    if (!order) {
        throw new ApiError(404, "Order not found");
    }

    // Only pending orders can be cancelled
    if (order.status !== "Pending") {
        throw new ApiError(
            400,
            "Only pending orders can be cancelled"
        );
    }

    order.status = "Cancelled";

    await order.save();

    res.status(200).json({
        success: true,
        message: "Order cancelled successfully",
        order,
    });
});




// Seller part of the order controller

// GET SELLER ORDERS
module.exports.getSellerOrders = asyncHandler(async (req, res) => {
    const sellerId = req.user._id;

    // Find products owned by this seller
    const FreshProduct = require("../models/FreshProduct");

    const sellerProducts = await FreshProduct.find({
        owner: sellerId,
    }).select("_id");

    const productIds = sellerProducts.map(
        (product) => product._id
    );

    // Find orders containing seller's products
    const orders = await Order.find({
        "items.product": { $in: productIds },
    })
        .populate("buyer", "fullName email")
        .populate(
            "items.product",
            "productName images owner"
        )
        .sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: orders.length,
        orders,
    });
});



// UPDATE ORDER STATUS
module.exports.updateOrderStatus = asyncHandler(async (req, res) => {
    const sellerId = req.user._id;
    const { status } = req.body;

    const allowedStatuses = [
        "Pending",
        "Confirmed",
        "Shipped",
        "Delivered",
    ];

    if (!allowedStatuses.includes(status)) {
        throw new ApiError(400, "Invalid order status");
    }

    const FreshProduct = require("../models/FreshProduct");

    // Find seller's products
    const sellerProducts = await FreshProduct.find({
        owner: sellerId,
    }).select("_id");

    const productIds = sellerProducts.map(
        (product) => product._id
    );

    // Find the order and make sure it contains
    // at least one product belonging to this seller
    const order = await Order.findOne({
        _id: req.params.id,
        "items.product": { $in: productIds },
    });

    if (!order) {
        throw new ApiError(
            404,
            "Order not found or you are not the seller of this order"
        );
    }

    // Prevent changing a cancelled order
    if (order.status === "Cancelled") {
        throw new ApiError(
            400,
            "Cancelled orders cannot be updated"
        );
    }

    order.status = status;

    await order.save();

    res.status(200).json({
        success: true,
        message: "Order status updated successfully",
        order,
    });
});