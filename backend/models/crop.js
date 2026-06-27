const mongoose = require("mongoose");
const { type } = require("node:os");
const schema = mongoose.Schema;

const CropSchema = new schema({
    cropName:{
        type:String,
    },
    description: {
        type: String,
        default: ""
    },

    category: {
        type: String,
        enum: [
            "vegetable",
            "fruit",
            "grain",
            "leafy",
            "dairy-feed",
            "other"
        ],
        default: "vegetable"
    },

    quality:{
        type:String,
        enum:["A","B","C"]
    },

    unit: {
        type: String,
        enum: ["kg", "quintal", "ton"],
        default: "kg"
    },

    pricePerUnit:{

        type:Number,
    },
    harvestDate:{

        type:Date,
    },

    expiryDate:{
        type:Date
    },

    freshnessStatus: {
        type: String,
        enum: ["fresh", "medium", "expiring"],
        default: "fresh"
    },

    status:{
        type:String,
        enum:["active","Sold","expired"]
    },
    
    image:{
        type:String,
    }

}); 

const Crop = mongoose.model("Crop","CropSchema");
module.exports = Crop;