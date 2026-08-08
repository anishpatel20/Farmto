const User = require("../models/User");
const FreshProduct = require("../models/FreshProduct");

const uploadToCloudinary = require("../utils/cloudinaryUpload");
const cloudinary = require("../config/cloudinary");
const asyncHandler = require("../utils/errorHandling/asyncHandler");
const ApiError = require("../utils/errorHandling/ApiError");


exports.addProduct = asyncHandler(async (req, res) => {

    // console.log("BODY:", req.body);

    // console.log("FILES:", req.files);


    const uploadedImages = [];


    // Upload images to Cloudinary

    if (req.files && req.files.length > 0) {

        for (const file of req.files) {

            //uploading the images
            const result = await uploadToCloudinary(file,"farmcycle/products");

            //after upload img then its return url
            uploadedImages.push({
                url: result.secure_url,
                filename: result.public_id
            });
        }
    }


    // console.log(req.body);
    const productData = {
        ...req.body,
        quantity: Number(req.body.quantity),
        price: Number(req.body.price),
        minimumOrder: Number(req.body.minimumOrder),
    };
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
});


exports.getAllProducts = asyncHandler(async (req, res) => {

    // console.log(req.query);
    const { search, category, city, sort } = req.query;

    // Default filter
    let query = {
        status: "available"
    };

    // Search condition
    if (search) {
        query.$text = {
            $search: search
        };
    }

    // Category filter
    if (category && category !== "All") {
        query.category = category;
    }

     // Location filter
    if (city && city !== "All Locations") {
        query.city = city;
    }

    // Sorting
    let sortQuery = { createdAt: -1 };

    if (sort === "Price: Low to High") {
        sortQuery = { price: 1 };
    }
    else if (sort === "Price: High to Low") {
        sortQuery = { price: -1 };
    }
    else if (sort === "Oldest") {
        sortQuery = { createdAt: 1 };
    }



    const products = await FreshProduct.find(
        query,                            //query is the object that carry {category,city,sort,location}.
        search ? { score: { $meta: "textScore" } } : {}
    )
        .populate(        //Currently MongoDB stores: user_id , but we use populate() MongoDB replaces: {product {user:"anish",email:"fasdfa"}}
            "owner",
            "fullName email"
        )
        .sort(
            sortQuery
        );


    res.status(200).json({
        success: true,
        count: products.length,
        products
    });
});


//Get single product detail
exports.getSingleProduct = asyncHandler(async (req, res) => {

    const { id } = req.params;

    const product = await FreshProduct.findById(id).populate("owner", "fullName email");

    if (!product) {
        throw new ApiError(404, "Product not found");
    }
    res.status(200).json({ success: true, product });
});


// Get Farmer Own Products
exports.getMyProducts = asyncHandler(async (req, res) => {
    const products = await FreshProduct.find({
        owner: req.user._id
    })
        .sort({
            createdAt: -1
        });

    res.status(200).json({
        success: true,
        count: products.length,
        products

    });
});

// Delete the Listing
exports.deleteProduct = asyncHandler(async (req, res) => {
    const { id } = req.params;

    // Find product
    const product = await FreshProduct.findById(id);

    if (!product) {
        throw new ApiError(404, "Product not found");
    }

    // Check ownership
    if (product.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "You are not allowed to delete this product");
    }

    // Delete images from Cloudinary
    for (const image of product.images) {
        await cloudinary.uploader.destroy(
            image.filename
        );
    }

    // Delete product from MongoDB
    await FreshProduct.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: "Product deleted successfully"
    });
});


exports.updateProduct = asyncHandler(async (req, res) => {
    const { id } = req.params;
    // Find product
    const product = await FreshProduct.findById(id);

    if (!product) {
        throw new ApiError(404, "Product not found");
    }


    // Check ownership
    if (
        product.owner.toString()
        !==
        req.user._id.toString()
    ) {
        throw new ApiError(403, "You are not allowed to update this product");
    }

    // Update normal fields
    const updatedData = {
        ...req.body,
        ...(req.body.quantity !== undefined && { quantity: Number(req.body.quantity) }),
        ...(req.body.price !== undefined && { price: Number(req.body.price) }),
        ...(req.body.minimumOrder !== undefined && { minimumOrder: Number(req.body.minimumOrder) }),
    };


    // Images the user chose to keep (sent from frontend as a JSON string)
    let keptImages = product.images;

    if (req.body.existingImages) {
        try {
            keptImages = JSON.parse(req.body.existingImages);
        } catch (e) {
            throw new ApiError(400, "Invalid existingImages format");
        }
    }

    // Figure out which images were removed, so we can delete them from Cloudinary
    const keptFilenames = new Set(keptImages.map((img) => img.filename));
    const removedImages = product.images.filter(
        (img) => !keptFilenames.has(img.filename)
    );

    for (const image of removedImages) {
        await cloudinary.uploader.destroy(image.filename);
    }

   // Upload any newly added files
    let uploadedImages = [];
    if (req.files && req.files.length > 0) {
        for (const file of req.files) {
            const result = await uploadToCloudinary(file);
            uploadedImages.push({
                url: result.secure_url,
                filename: result.public_id
            });
        }
    }

    // Final image list = kept existing + newly uploaded
    updatedData.images = [...keptImages, ...uploadedImages];


    // Don't let existingImages (a form field, not a schema field) leak into the update
    //Remove Temporary Field  is not part of your schema. Without deleting it, MongoDB would try to save
    delete updatedData.existingImages;


    const updatedProduct = await FreshProduct.findByIdAndUpdate(
        id,
        updatedData,
        {
            // returnDocument: "after"
            new: true 
        }

    );

    res.status(200).json({
        success: true,
        message: "Product updated successfully",
        product: updatedProduct
    });
});