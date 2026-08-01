const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploads");

const {
    getProfile,
    updateProfile,
    changePassword,
} = require("../controller/userController");

router.get("/profile", protect, getProfile);

router.put("/profile", protect,upload.single("image"), updateProfile);


router.put("/change-password", protect,changePassword);

router.delete("/delete", protect);

module.exports = router;