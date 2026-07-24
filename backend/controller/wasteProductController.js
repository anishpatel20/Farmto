const User = require("../models/User");
const WasteProduct = require("../models/WasteProduct");

const uploadToCloudinary = require("../utils/cloudinaryUpload");
const cloudinary = require("../config/cloudinary");

exports.addWaste = async (req, res) => {

    try {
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

        const wasteData = req.body;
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
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// GET ALL WASTE
// Search + Filter + Sort
exports.getAllWaste = async (req, res) => {

    try {
        const {
            search,
            suitableFor,
            city,
            sort
        } = req.query;

        let query = {
            status: "Available"
        };

        // Search
        if (search) {
            query.$text = {
                $search: search
            };
        }

        // Category filter
        if (suitableFor &&suitableFor !== "All"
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
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET SINGLE WASTE
exports.getSingleWaste = async (req, res) => {

    try {
        const { id } = req.params;

        const waste = await WasteProduct.findById(id)
            .populate(
                "owner",
                "fullName email"
            );


        if (!waste) {
            return res.status(404).json({
                success: false,
                message: "Waste not found"
            });
        }

        res.status(200).json({
            success: true,
            waste
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }

};


// GET MY WASTE PRODUCTS
exports.getMyWastes = async (req, res) => {
    try {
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
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE WASTE
exports.deleteWaste = async (req, res) => {
    try {
        const { id } = req.params;
        const waste = await WasteProduct.findById(id);
        if (!waste) {
            return res.status(404).json({
                success: false,
                message: "Waste not found"
            });
        }

        // Ownership check
        if (waste.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to delete this waste"
            });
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
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE WASTE
exports.updateWaste = async (req, res) => {

    try {
        const { id } = req.params;
        const waste = await WasteProduct.findById(id);

        if (!waste) {
            return res.status(404).json({
                success: false,
                message: "Waste not found"
            });
        }

        // Ownership check
        if (waste.owner.toString() !== req.user._id.toString()) {

            return res.status(403).json({
                success: false,
                message: "You are not allowed to update this waste"
            });
        }

        const updatedData = {
            ...req.body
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
                return res.status(400).json({
                    success: false,
                    message: "Invalid existingImages format"
                });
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
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};






