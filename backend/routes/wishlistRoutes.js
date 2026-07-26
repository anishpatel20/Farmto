const express=require("express");
const router=express.Router();

const {
addWishlist,
getWishlist,
removeWishlist
}=require("../controller/wishlistController");


const {protect}=require("../middleware/authMiddleware");

// Add
router.post("/add/:productId",protect,addWishlist);

// Get
router.get("/",protect,getWishlist);

// Remove
router.delete("/remove/:productId",protect,removeWishlist);

module.exports=router;