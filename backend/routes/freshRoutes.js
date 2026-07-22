const express = require("express")
const router = express.Router();
const { protect } = require("../middleware/authMiddleware"); // using this middleware we can check Whether Logged in 
const upload = require("../middleware/uploads");

const { addProduct } = require("../controller/freshProductController");

router.post(
    "/",
    protect,
    upload.array("images", 5),
    addProduct
);

module.exports = router;