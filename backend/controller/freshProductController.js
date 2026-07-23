const User = require("../models/User");
const FreshProduct = require("../models/FreshProduct");

const uploadToCloudinary = require("../utils/cloudinaryUpload");
const cloudinary = require("../config/cloudinary");


exports.addProduct = async (req, res) => {
    try {

        // console.log("BODY:", req.body);

        // console.log("FILES:", req.files);


        const uploadedImages = [];


        // Upload images to Cloudinary

        if (req.files && req.files.length > 0) {

            for (const file of req.files) {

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
            images: uploadedImages
        });

        res.status(201).json({
            success: true,
            message: "Product added successfully",
            product
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    } 
};


exports.getAllProducts = async (req, res) => {
    try {

        const products = await FreshProduct.find({
            status: "available"
        })
            .populate(        //Currently MongoDB stores: user_id , but we use populate() MongoDB replaces: {product {user:"anish",email:"fasdfa"}}
                "owner",
                "fullName email"
            )
            .sort({             //Sort Latest Products First
                createdAt: -1
            });


        res.status(200).json({
            success: true,
            count: products.length,
            products
        });

    }
    catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message

        });
    }
}


//Get single product detail
exports.getSingleProduct = async (req, res) => {
    try {

        const { id } = req.params;
        const product = await FreshProduct.findById(id).populate("owner", "fullName email");

        if (!product) 
        {
            return res.status(404).json({ success: false, message: "Product not found" });
        }
        res.status(200).json({ success: true, product});

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};


// Get Farmer Own Products
exports.getMyProducts = async(req,res)=>{
    try{
        const products = await FreshProduct.find({
            owner:req.user._id
        })
        .sort({
            createdAt:-1
        });

        res.status(200).json({
            success:true,
            count:products.length,
            products

        });
    }
    catch(error){
        console.log(error);
        res.status(500).json({

            success:false,

            message:error.message

        });
    }

};

// Delete the Listing
exports.deleteProduct = async(req,res)=>{
    try{
        const { id } = req.params;

        // Find product
        const product = await FreshProduct.findById(id);

        if(!product){
            return res.status(404).json({
                success:false,
                message:"Product not found"
            });
        }

        // Check ownership
        if(product.owner.toString() !== req.user._id.toString())
        {
            return res.status(403).json({
                success:false,
                message:"You are not allowed to delete this product"
            });
        }

        // Delete images from Cloudinary
        for(const image of product.images){
            await cloudinary.uploader.destroy(
                image.filename
            );
        }

        // Delete product from MongoDB
        await FreshProduct.findByIdAndDelete(id);
        res.status(200).json({
            success:true,
            message:"Product deleted successfully"
        });
    }

    catch(error){
        console.log(error);
        res.status(500).json({
            success:false,
            message:error.message
        });
    }

};


exports.updateProduct = async(req,res)=>{
    try{
        const { id } = req.params;
        // Find product
        const product = await FreshProduct.findById(id);

        if(!product){
            return res.status(404).json({
                success:false,
                message:"Product not found"
            });
        }


        // Check ownership
        if(
            product.owner.toString()
            !==
            req.user._id.toString()
        )
        {
            return res.status(403).json({
                success:false,
                message:"You are not allowed to update this product"
            });
        }

        // Update normal fields
        const updatedData = {
            ...req.body
        };


        // If new images uploaded
        if(req.files && req.files.length > 0){
            const uploadedImages = [];
            for(const file of req.files){
                const result = await uploadToCloudinary(file);

                uploadedImages.push({
                    url:result.secure_url,
                    filename:result.public_id
                });
            }

            updatedData.images = [
                ...product.images,
                ...uploadedImages
            ];
        }

        const updatedProduct = await FreshProduct.findByIdAndUpdate(
            id,
            updatedData,
            {
                returnDocument: "after"
            }

        );

        res.status(200).json({
            success:true,
            message:"Product updated successfully",
            product:updatedProduct
        });
    }
    catch(error){
        console.log(error);
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};
