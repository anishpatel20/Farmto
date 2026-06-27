const mongoose = require("mongoose");
const { type } = require("node:os");
const schema = mongoose.Schema;

const userSchema = new schema({
    name:{
        type:String,
    },

    email:{
        type:String,
    },

    role:{
        type:String,
        enum:["farmer","buyer","admin"],

    },

    phone:{
        type:Number,
    },

    profileimage:{
        type:String,
    },

    address:{
        type:String,
    }


});

const User = mongoose.model("User","userSchema");
module.exports = User;

