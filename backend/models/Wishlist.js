const mongoose = require("mongoose");


const wishlistSchema = new mongoose.Schema({

    // Owner of wishlist
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },


    // Products saved by buyer
    products:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"FreshProduct"
        }
    ]
    
},{timestamps:true});


module.exports = mongoose.model(
    "Wishlist",
    wishlistSchema
);