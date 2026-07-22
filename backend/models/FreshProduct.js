const mongoose = require("mongoose");
const schema = mongoose.Schema;

const productSchema = new schema({

    // Farmer who added product
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    productName: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        enum: [
            "Vegetables",
            "Fruits",
            "Grains"
        ],
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: 1
    },
    harvestDate: {
        type: Date,
        required: true
    },

    expiryDate: {
        type: Date,
        required: true
    },

    description: {
        type: String,
        required: true,
        maxlength: 500
    },
    // Pricing
    price: {
        type: Number,
        required: true,
        min: 1
    },

    minimumOrder: {
        type: Number,
        required: true,
        min: 1
    },

    priceType: {
        type: String,
        enum: [
            "fixed",
            "negotiable"
        ],
        default: "fixed"
    },
    // Product status managed by system
    status: {
        type: String,
        enum: [
            "available",
            "sold",
            "expired"
        ],
        default: "available"
    },


    // Location

    state: {
        type: String,
        required: true
    },

    district: {
        type: String,
        required: true
    },

    city: {
        type: String,
        required: true
    },

    area: {
        type: String,
        required: true
    },

    landmark: {
        type: String,
        required: true
    },

    pincode: {
        type: String,
        required: true
    },

    // Images from Cloudinary
    images: [
        {
            url: String,
            filename: String
        }
    ],


},
    {
        timestamps: true
    },


);

//MongoDB can search faster. Add Index For Search
productSchema.index({
    productName: "text",
    description: "text"
});


const FreshProduct = mongoose.model(
    "FreshProduct",
    productSchema
);
module.exports = FreshProduct;