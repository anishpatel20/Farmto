const mongoose = require("mongoose");


const cartSchema = new mongoose.Schema({

    // Owner of Cart
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true   //each buyer should have only one cart
    },
 

    // Products saved by buyer
    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "FreshProduct",
                required: true
            },

            quantity: {
                type: Number,
                required: true,
                default: 1,
                min: 1//minimum 1 one quantity
            }
        }
    ]

}, { timestamps: true });


module.exports = mongoose.model(
    "Cart",
    cartSchema
);