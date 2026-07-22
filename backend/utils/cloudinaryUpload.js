const cloudinary = require("../config/cloudinary");


const uploadToCloudinary = (file)=>{

    return new Promise((resolve,reject)=>{

        cloudinary.uploader.upload_stream(
            {
                folder:"farmcycle/products"
            },

            (error,result)=>{

                if(error){
                    // console.log("🔥 Cloudinary Error:", error);
                    reject(error);
                }
                else{
                    // console.log("✅ Cloudinary Success:", result);

                    resolve(result);
                }
            }
        ).end(file.buffer);
    });
};


module.exports = uploadToCloudinary;