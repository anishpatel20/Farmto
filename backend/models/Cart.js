const mongoose = require("mongoose");


const cartSchema = new mongoose.Schema({

    // Owner of Cart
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
    "Cart",
    cartSchema
);