const express = require("express")
const router = express.Router();
const { protect } = require("../middleware/authMiddleware"); // using this middleware we can check Whether Logged in 
const upload = require("../middleware/uploads");

const { addProduct ,getAllProducts,getSingleProduct, getMyProducts,deleteProduct,updateProduct} = require("../controller/freshProductController");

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
    "/my-products",
    protect,
    getMyProducts
);

router.put(
    "/:id",
    protect,
    upload.array("images",5),
    updateProduct
);

router.delete(
    "/:id",
    protect,
    deleteProduct
);

router.get(
 "/:id",
 getSingleProduct
);


module.exports = router;