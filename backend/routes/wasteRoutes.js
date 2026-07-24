const express = require("express")
const router = express.Router();
const { protect } = require("../middleware/authMiddleware"); // using this middleware we can check Whether Logged in 
const upload = require("../middleware/uploads");


const {
    addWaste,
    getAllWaste,
    getSingleWaste,
    updateWaste,
    deleteWaste,
    getMyWastes
} = require("../controller/wasteProductController");




// Add Waste
// Farmer only
router.post(
    "/",
    protect,
    upload.array("images", 5),
    addWaste
);



// Get All Waste
// Buyer + Farmer
//Search is also perform on this
router.get(
    "/",
    getAllWaste
);



// My Wastes Products
router.get(
    "/my-waste-products",
    protect,
    getMyWastes
);



// Get Single Waste
router.get(
    "/:id",
    getSingleWaste
);



// Update Waste

router.put(
    "/:id",
    protect,
    upload.array("images",5),
    updateWaste
);



// Delete Waste
router.delete(
    "/:id",
    protect,
    deleteWaste
);



module.exports = router;