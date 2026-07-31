const Cart = require("../models/Cart");
const FreshProduct = require("../models/FreshProduct");
const asyncHandler = require("../utils/errorHandling/asyncHandler");
const ApiError = require("../utils/errorHandling/ApiError");

// Add Product To Cart
exports.addToCart = asyncHandler(async (req, res) => {
    const { productId } = req.params;
    let { quantity = 1 } = req.body;

    quantity = Number(quantity);

    if (isNaN(quantity) || quantity < 1) {
        throw new ApiError(400, "Quantity must be at least 1", { field: "quantity" });
    }

    const product = await FreshProduct.findById(productId);

    if (!product) {
        throw new ApiError(404, "Product not found");
    }

    if (product.status !== "available") {
        throw new ApiError(400, "This product is not available");
    }

    if (quantity > product.quantity) {
        throw new ApiError(400, `Only ${product.quantity} KG is available`);
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
        cart = await Cart.create({
            user: req.user._id,
            items: [{ product: productId, quantity }]
        });
    } else {
        const existingItem = cart.items.find(
            item => item.product.toString() === productId
        );

        if (existingItem) {
            const newQuantity = existingItem.quantity + quantity;

            if (newQuantity > product.quantity) {
                throw new ApiError(400, `Only ${product.quantity} KG is available`);
            }
            existingItem.quantity = newQuantity;
        } else {
            cart.items.push({ product: productId, quantity });
        }

        await cart.save();
    }

    const updatedCart = await Cart.findById(cart._id).populate("items.product");

    res.status(200).json({
        success: true,
        message: "Product added to cart successfully",
        cart: updatedCart
    });
});

// Get User Cart
exports.getCart = asyncHandler(async (req, res) => {
    const cart = await Cart.findOne({ user: req.user._id }).populate({
        path: "items.product",
        populate: { path: "owner", select: "fullName" }
    });

    if (!cart) {
        return res.status(200).json({
            success: true,
            cart: { items: [] }
        });
    }

    res.status(200).json({ success: true, cart });
});

// Update Cart Quantity
exports.updateCartQuantity = asyncHandler(async (req, res) => {
    const { productId } = req.params;
    const { quantity } = req.body;

    if (quantity < 1) {
        throw new ApiError(400, "Quantity must be at least 1", { field: "quantity" });
    }

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
        throw new ApiError(404, "Cart not found");
    }

    const item = cart.items.find(
        item => item.product.toString() === productId
    );

    if (!item) {
        throw new ApiError(404, "Product not found in cart");
    }

    item.quantity = quantity;

    await cart.save();

    res.status(200).json({
        success: true,
        message: "Quantity updated",
        cart
    });
});

// Remove Item From Cart
exports.removeFromCart = asyncHandler(async (req, res) => {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
        throw new ApiError(404, "Cart not found");
    }

    cart.items = cart.items.filter(
        item => item.product.toString() !== productId
    );

    await cart.save();

    res.status(200).json({
        success: true,
        message: "Product removed from cart",
        cart
    });
});