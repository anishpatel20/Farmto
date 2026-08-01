const User = require("../models/User");
const asyncHandler = require("../utils/errorHandling/asyncHandler");
const ApiError = require("../utils/errorHandling/ApiError");

// Importing utility functions for handling Cloudinary operations 
const uploadToCloudinary = require("../utils/cloudinaryUpload");
const { deleteFromCloudinary } = require("../utils/deleteFromCloudinary");

//Change password
const bcrypt = require("bcryptjs");

module.exports.getProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    res.status(200).json({
        success: true,
        message: "Profile fetched successfully",
        user,
    });
});

module.exports.updateProfile = asyncHandler(async (req, res) => {

    const {
        fullName,
        phone,
        address,
        city,
        state,
        pincode,
    } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    // Update text fields
    user.fullName = fullName?.trim() || user.fullName;
    user.phone = phone?.trim() || "";
    user.address = address?.trim() || "";
    user.city = city?.trim() || "";
    user.state = state?.trim() || "";
    user.pincode = pincode?.trim() || "";

    // Upload new image if provided
    if (req.file) {

        // Delete old Cloudinary image
        if (user.profileImage?.public_id) {
            await deleteFromCloudinary(user.profileImage.public_id);
        }

        // Upload new image
        const result = await uploadToCloudinary(
            req.file,
            "farmto/profile"
        );

        user.profileImage = {
            url: result.secure_url,
            public_id: result.public_id,
        };
    }

    await user.save();

    const updatedUser = await User.findById(user._id).select("-password");

    res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user: updatedUser,
    });

});



module.exports.changePassword = asyncHandler(async (req, res) => {

    const {
        currentPassword,
        newPassword,
    } = req.body;

    if (!currentPassword || !newPassword) {
        throw new ApiError(400, "All fields are required");
    }

    const user = await User.findById(req.user._id);

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    if (newPassword.length < 6) {
        throw new ApiError(
            400,
            "Password must be at least 6 characters long"
        );
    }

    // Verify current password
    const isMatch = await bcrypt.compare(
        currentPassword,
        user.password
    );

    if (!isMatch) {
        throw new ApiError(400, "Current password is incorrect");
    }



    // Prevent same password
    if (currentPassword === newPassword) {
        throw new ApiError(
            400,
            "New password must be different from current password"
        );
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);

    user.password = await bcrypt.hash(
        newPassword,
        salt
    );

    await user.save();

    res.status(200).json({
        success: true,
        message: "Password changed successfully",
    });

});