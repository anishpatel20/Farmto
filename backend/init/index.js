const mongoose = require("mongoose");
const User = require("/models/user.js");

const mongo_url = "mongodb://127.0.0.1:27017/farmto";

main()
.then(()=>{
    console.log("Database connection successful");
})
.catch(err =>{
    console.log(err);
})

async function main(){
    await mongoose.connect(mongo_url);
}
