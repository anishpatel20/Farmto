const User = require("../models/User");
const bcrypt = require("bcryptjs"); // password encryption
const { registerSchema, loginSchema } = require("../validation/dataValidation");
const asyncHandler = require("../utils/errorHandling/asyncHandler");
const ApiError = require("../utils/errorHandling/ApiError");


//JWT authentication
const generateToken = require("../utils/generateToken");

//Registration api
module.exports.registerUser = asyncHandler(async (req, res) => {
    // using joi we can check whether some values are missing or not;
    const { error } = registerSchema.validate(req.body);

    if (error) {
        throw new ApiError(400, error.details[0].message, {
            field: error.details[0].path[0],
        });
    }

    const { fullName, email, password, role, phone } = req.body;

    const existingUser = await User.findOne({ email }); // we can check email is already exist or not 

    if (existingUser) {
        throw new ApiError(400, "Email already exists", {
            field: "email",
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    // console.log(hashedPassword);

    //create new user
    const newUser = await User.create({
        fullName,    // i required to write this because in the mongodb we can store the key in camelCase
        email,
        password: hashedPassword,
        role,
        phone,
    });


    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: newUser._id,
            fullName: newUser.fullName,
            email: newUser.email,
            phone: newUser.phone,
            role: newUser.role,
        },
    });

    // console.log("Received register data:", req.body);

});





// Login Api 
module.exports.loginUser = asyncHandler(async (req, res) => {

    const { email, password } = req.body;

    // using joi we can check whether some values are missing or not;
    const { error } = loginSchema.validate(req.body);

    if (error) {
        throw new ApiError(400, error.details[0].message, { field: error.details[0].path[0] });
    }

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
        throw new ApiError(401, "Invalid email", { field: "email" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new ApiError(401, "Invalid password", { field: "password" });
    }

    // Generate JWT
    const token = generateToken(user._id);

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 24 * 60 * 60 * 1000, // 1 days
    });

    // Success response
    res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
            id: user._id,
            fullName: user.fullName,
            email: user.email,
            role: user.role,
            phone: user.phone,
            address: user.address,
            city: user.city,
            state: user.state,
            pincode: user.pincode,
            profileImage: user.profileImage,
        },
    });

});


//LogOut
module.exports.logoutUser = asyncHandler((req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: true,
        sameSite: "none",
    });

    res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
});



//owner detail send to frontend
module.exports.getMe = asyncHandler(async (req, res) => {

    if (!req.user) {
        throw new ApiError(401, "Not authenticated");
    }

    res.status(200).json({
        success: true,
        user: req.user,
    });
});