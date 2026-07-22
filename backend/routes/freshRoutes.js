const express = require("express")
const router = express.Router();
const { protect } = require("../middleware/authMiddleware"); // using this middleware we can check Whether Logged in 
const upload = require("../middleware/uploads");

const { addProduct ,getAllProducts,getSingleProduct} = require("../controller/freshProductController");

router.post(
    "/",
    protect,
    upload.array("images", 5),
    addProduct
);

router.get(
    "/",
    getAllProducts
);

router.get(
 "/:id",
 getSingleProduct
);

module.exports = router;