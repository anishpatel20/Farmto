const Cart = require("../models/Cart");
const FreshProduct = require("../models/FreshProduct");

// Add Product To Cart
exports.addToCart = async (req, res) => {
    try {

        const { productId } = req.params;
        let { quantity = 1 } = req.body;  // when frontend send the quantity = 12 or other then , default is ignored!

        // Convert quantity to number
        quantity = Number(quantity);

        // Validate quantity
        if (isNaN(quantity) || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be at least 1"
            });
        }

        // Find product
        const product = await FreshProduct.findById(productId);
        // console.log(product);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        // Check product status
        if (product.status !== "available") {
            return res.status(400).json({
                success: false,
                message: "This product is not available"
            });
        }

        // Check stock
        if (quantity > product.quantity) {
            return res.status(400).json({
                success: false,
                message: `Only ${product.quantity} KG is available`
            });
        }

        // Find user's cart
        let cart = await Cart.findOne({
            user: req.user._id
        });

        // If cart doesn't exist
        if (!cart)
        {
            cart = await Cart.create({
                user: req.user._id,
                items: [
                    {
                        product: productId,
                        quantity
                    }
                ]
            });

        } 

        // If cart exists
        else 
        {
            // Check if product already exists in cart
            const existingItem = cart.items.find(
                item => item.product.toString() === productId
            );

            // Product already in cart
            if (existingItem) {
                const newQuantity = existingItem.quantity + quantity;

                // Prevent exceeding stock
                if (newQuantity > product.quantity) {
                    return res.status(400).json({
                        success: false,
                        message: `Only ${product.quantity} KG is available`
                    });
                }
                existingItem.quantity = newQuantity;
            } 
            else {

                // Add new product
                cart.items.push({
                    product: productId,
                    quantity
                });

            }

            await cart.save();
        }

        // Return updated cart
        const updatedCart = await Cart.findById(cart._id)
            .populate("items.product");

        return res.status(200).json({
            success: true,
            message: "Product added to cart successfully",
            cart: updatedCart
        });

    } 
    catch (error) {

        console.error("Add To Cart Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }
};

// Get User Cart
exports.getCart = async (req, res) => {
    try {

        const cart = await Cart.findOne({
            user: req.user._id
        }).populate({
            path: "items.product",
            populate: {
                path: "owner",
                select: "fullName"
            }
        });

        if (!cart) {
            return res.status(200).json({
                success: true,
                cart: {
                    items: []
                }
            });
        }

        res.status(200).json({
            success: true,
            cart
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};



// Update Cart Quantity
exports.updateCartQuantity = async (req, res) => {

    try {

        const { productId } = req.params;
        const { quantity } = req.body;

        if (quantity < 1) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be at least 1"
            });
        }

        const cart = await Cart.findOne({
            user: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });
        }

        const item = cart.items.find(
            item => item.product.toString() === productId
        );

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Product not found in cart"
            });
        }

        item.quantity = quantity;

        await cart.save();

        res.status(200).json({
            success: true,
            message: "Quantity updated",
            cart
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};



// Remove Item From Cart
exports.removeFromCart = async (req, res) => {

    try {

        const { productId } = req.params;

        const cart = await Cart.findOne({
            user: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });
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

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};