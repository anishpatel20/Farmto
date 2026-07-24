const mongoose = require("mongoose");


const wasteProductSchema = new mongoose.Schema(
{

    // Seller Information

    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },


    // Waste Information
    WasteName: {
        type: String,
        required: true,
        trim: true
    },

    wasteType:{
        type:String,
        required:true,
        enum:[
            "VegatableWaste",
            "FruitPeels",
            "DryLeaves",
            "others"
        ]
    },


    suitableFor:{
        type:String,
        required:true,
        enum:[
            "Cow",
            "Buffalo",
            "Goat",
            "Sheep",
            "Compost",
            "Biogas",
            "Poultry",
            "Organic Farming"
        ]
    },


    condition:{
        type:String,
        required:true,
        enum:[
            "Fresh",
            "Semi-Dry",
            "Dry",
            "Wet",
            "Mixed"
        ]
    },


    quantity:{
        type:Number,
        required:true
    },


    collectionDate:{
        type:Date,
        required:true
    },


    description:{
        type:String,
        required:true,
        maxlength:500
    },



    // Pricing

    price:{
        type:Number,
        required:true
    },


    minimumOrder:{
        type:Number,
        required:true
    },


    priceType:{
        type:String,
        enum:[
            "fixed",
            "negotiable"
        ],
        default:"fixed"
    },



    pickupOption:{
        type:String,
        enum:[
            "pickup",
            "delivery"
        ],
        default:"pickup"
    },


    // Location


    state:{
        type:String,
        required:true
    },


    district:{
        type:String,
        required:true
    },


    village:{
        type:String,
        required:true
    },


    city:{
        type:String,
        required:true
    },


    landmark:{
        type:String,
        required:true
    },


    pincode:{
        type:String,
        required:true
    },


    // Images from Cloudinary

    images: [
        {
            url: String,
            filename: String
        }
    ],

    // Terms accepted from frontend
    // We normally don't store this,
    // only validate in frontend/backend

    status:{
        type:String,
        enum:[
            "Available",
            "Sold"
        ],
        default:"Available"
    }
},
{
    timestamps:true
});


// Search Index

wasteProductSchema.index({

    wasteType:"text",
    suitableFor:"text",
    condition:"text",
    description:"text"

});


module.exports = mongoose.model(
    "WasteProduct",
    wasteProductSchema
);