// i created the file for deleteing the profile picture
const cloudinary = require("../config/cloudinary");

module.exports.deleteFromCloudinary = async (publicId) => {
    if (!publicId) return;
    await cloudinary.uploader.destroy(publicId);

};
