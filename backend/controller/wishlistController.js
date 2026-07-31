const Wishlist = require("../models/Wishlist");
const FreshProduct = require("../models/FreshProduct");
const asyncHandler = require("../utils/errorHandling/asyncHandler");
const ApiError = require("../utils/errorHandling/ApiError");


// Add Product To Wishlist
exports.addWishlist = asyncHandler(async (req, res) => {

    const {productId}=req.params;

    // check product exists
    const product = await FreshProduct.findById(productId);


    if(!product){
        throw new ApiError(404, "Product not found");
    }

    // find user wishlist
    let wishlist = await Wishlist.findOne({
        user:req.user._id
    });



    // if wishlist not created
    if(!wishlist){
        wishlist = await Wishlist.create({
            user:req.user._id,
            products:[
                productId
            ]
        });
    }
    else{
        // prevent duplicate product
        if(wishlist.products.some(id => id.toString() === productId)){
            throw new ApiError(400, "Product already in wishlist");
        }

        wishlist.products.push(productId);
        await wishlist.save();
    }

    res.status(200).json({
        success:true,
        message:"Product added to wishlist",
        wishlist
    });
});

// Get User Wishlist

exports.getWishlist = asyncHandler(async (req, res) => {
    const wishlist = await Wishlist.findOne({
        user:req.user._id
    })
    .populate("products");


    res.status(200).json({
        success:true,
        wishlist
    });
});


// Remove Product

exports.removeWishlist = asyncHandler(async (req, res) => {

    const {productId}=req.params;

    const wishlist = await Wishlist.findOne({
        user:req.user._id
    });



    if(!wishlist){
        throw new ApiError(404, "Wishlist empty");
    }


    wishlist.products = wishlist.products.filter( id=>id.toString() !== productId);

    await wishlist.save();


    res.status(200).json({
        success:true,
        message:"Removed from wishlist",
        wishlist
    });
});