const express = require("express")
const router = express.Router();
const { protect} = require("../middleware/authMiddleware"); // using this middleware we can check Whether Logged in 


const { registerUser, loginUser, getMe ,logoutUser,forgotPassword,resetPassword} = require("../controller/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", protect, logoutUser);
router.get("/me", protect, getMe);

router.post("/forgot-password", forgotPassword);

router.post("/reset-password/:token", resetPassword);


module.exports = router;