const User = require("../models/User");
const WasteProduct = require("../models/WasteProduct");

const uploadToCloudinary = require("../utils/cloudinaryUpload");
const cloudinary = require("../config/cloudinary");
const asyncHandler = require("../utils/errorHandling/asyncHandler");
const ApiError = require("../utils/errorHandling/ApiError");

exports.addWaste = asyncHandler(async (req, res) => {
    const uploadedImages = [];
    // Upload images to Cloudinary
    if (req.files && req.files.length > 0) {
        for (const file of req.files) {
            const result = await uploadToCloudinary(file, "farmcycle/waste");
            uploadedImages.push({
                url: result.secure_url,
                filename: result.public_id
            });
        }
    }

    const wasteData = {
        ...req.body,
        quantity: Number(req.body.quantity),
        price: Number(req.body.price),
        minimumOrder: Number(req.body.minimumOrder),
    };
    
    const waste = await WasteProduct.create({
        ...wasteData,
        owner: req.user._id,
        images: uploadedImages
    });

    res.status(201).json({
        success: true,
        message: "Waste product added successfully",
        waste
    });
});



// GET ALL WASTE
// Search + Filter + Sort
exports.getAllWaste = asyncHandler(async (req, res) => {

    const {
        search,
        suitableFor,
        city,
        sort
    } = req.query;


    let query = {
        status: 'available',
    };

    // Search
    if (search) {
        query.$text = {
            $search: search
        };
    }

    // Category filter
    if (suitableFor && suitableFor !== "All"
    ) {
        query.suitableFor = suitableFor;
    }
    
    // City Filter
    if (city && city !== "All Locations") {
        query.city = city;
    }

    let sortQuery = {
        createdAt: -1
    };

    if (sort === "Price: Low to High") {
        sortQuery = {
            price: 1
        };
    }

    else if (sort === "Price: High to Low") {
        sortQuery = {
            price: -1
        };
    }

    else if (sort === "Oldest") {

        sortQuery = {
            createdAt: 1
        };

    }

    const wastes = await WasteProduct.find(
        query,
        search ? { score: { $meta: "textScore" } } : {}
    )
        .populate(
            "owner",
            "fullName email"
        )
        .sort(sortQuery);


    res.status(200).json({
        success: true,
        count: wastes.length,
        wastes
    });
});

// GET SINGLE WASTE
exports.getSingleWaste = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const waste = await WasteProduct.findById(id)
        .populate(
            "owner",
            "fullName email"
        );


    if (!waste) {
        throw new ApiError(404, "Waste not found");
    }

    res.status(200).json({
        success: true,
        waste
    });
});


// GET MY WASTE PRODUCTS
exports.getMyWastes = asyncHandler(async (req, res) => {
    const wastes = await WasteProduct.find({
        owner: req.user._id
    })
        .sort({
            createdAt: -1
        });
    res.status(200).json({
        success: true,
        count: wastes.length,
        wastes
    });
});

// DELETE WASTE
exports.deleteWaste = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const waste = await WasteProduct.findById(id);
    if (!waste) {
        throw new ApiError(404, "Waste not found");
    }

    // Ownership check
    if (waste.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "You are not allowed to delete this waste");
    }

    // Delete Cloudinary Images
    for (const image of waste.images) {
        await cloudinary.uploader.destroy(
            image.filename
        );
    }
    await WasteProduct.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: "Waste deleted successfully"
    });
});

// UPDATE WASTE
exports.updateWaste = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const waste = await WasteProduct.findById(id);

    if (!waste) {
        throw new ApiError(404, "Waste not found");
    }

    // Ownership check
    if (waste.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "You are not allowed to update this waste");
    }

    const updatedData = {
        ...req.body,
        ...(req.body.quantity !== undefined && { quantity: Number(req.body.quantity) }),
        ...(req.body.price !== undefined && { price: Number(req.body.price) }),
        ...(req.body.minimumOrder !== undefined && { minimumOrder: Number(req.body.minimumOrder) }),
    };

    // Existing images kept from frontend
    let keptImages = waste.images;
    if (req.body.existingImages) {
        try {
            keptImages = JSON.parse(
                req.body.existingImages
            );
        }
        catch (error) {
            throw new ApiError(400, "Invalid existingImages format");
        }
    }

    // Find removed images
    const keptFilenames = new Set(
        keptImages.map(
            img => img.filename
        )
    );

    const removedImages = waste.images.filter(img => !keptFilenames.has(img.filename));

    for (const image of removedImages) {
        await cloudinary.uploader.destroy(
            image.filename
        );
    }

    // Upload new images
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

    updatedData.images = [
        ...keptImages,
        ...uploadedImages
    ];

    delete updatedData.existingImages;

    const updatedWaste = await WasteProduct.findByIdAndUpdate(
        id,
        updatedData,
        {
            new: true
        }
    );

    res.status(200).json({
        success: true,
        message: "Waste updated successfully",
        waste: updatedWaste
    });
});