
const FreshProduct = require("../models/FreshProduct");
const uploadToCloudinary = require("../utils/cloudinaryUpload");

exports.addProduct = async (req, res) => {
    try {

        // console.log("BODY:", req.body);

        // console.log("FILES:", req.files);


        const uploadedImages = [];


        // Upload images to Cloudinary

        if(req.files && req.files.length > 0){

            for(const file of req.files){
     
                //uploading the images
                const result = await uploadToCloudinary(file);

    
                //after upload img then its return url
                uploadedImages.push({
                    url: result.secure_url,
                    filename: result.public_id
                });

            }

        }

        // console.log(req.body);

        const productData = req.body;
        //adding Product data into mongodb
        const product = await FreshProduct.create({
            // this is the object
            ...productData,

            // logged in farmer id
            owner: req.user._id,  // req.user is the due to protect middleware(authmiddleware) , in this we get the owner id mongodb id
            images:uploadedImages
        });

        res.status(201).json({
            success: true,
            message: "Product added successfully",
            product
        });
    }
    catch (error) 
    {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};