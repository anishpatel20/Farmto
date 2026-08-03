const User = require("../models/User");
const bcrypt = require("bcryptjs"); // password encryption
const { registerSchema, loginSchema } = require("../validation/dataValidation");
const asyncHandler = require("../utils/errorHandling/asyncHandler");
const ApiError = require("../utils/errorHandling/ApiError");

//For sending email and Reset password
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");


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

    //The 10 is called the salt rounds (or cost factor).
    //jitna jada rounds utna jada secure . Higher value = slower hashing = more secure.
    const hashedPassword = await bcrypt.hash(password, 10);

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



//Forgot password

module.exports.forgotPassword = asyncHandler(async (req, res) => {
    const { email } = req.body;

    const user = await User.findOne({ email });
    // console.log(user);

    if (!user) {
        return res.status(200).json({
            success: true,
            message:
                "If an account with that email exists, a password reset link has been sent.",
        });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    const hashedToken = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");


    user.passwordResetToken = hashedToken;
    user.passwordResetExpires = Date.now() + 15 * 60 * 1000;

    await user.save();


    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

    const html = `
        <h2>Password Reset Request</h2>
        
        <p>You requested to reset your password.</p>
        
        <p>
        <a href="${resetUrl}">Reset Password</a>
        </p>

        <p>This link expires in 15 minutes.</p>

        <p>If you didn't request this, you can ignore this email.</p>
    `;

    try {
        await sendEmail({
            to: user.email,
            subject: "Reset Your Password",
            html,
        });

        return res.status(200).json({
            success: true,
            message:
                "If an account with that email exists, a password reset link has been sent.",
        });

    } catch (error) {
        user.passwordResetToken = undefined;
        user.passwordResetExpires = undefined;

        await user.save();

        throw new ApiError(
            500,
            "Unable to send reset email. Please try again later."
        );
    }
});



module.exports.resetPassword = asyncHandler(async (req, res) => {
    const { token } = req.params;
    const { password } = req.body;


    const hashedToken = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");


    const user = await User.findOne({
        passwordResetToken: hashedToken,
        passwordResetExpires: { $gt: Date.now() }, //if the token is expired then it will not return the user
    });

    if (!user) {
        throw new ApiError(
            400,
            "Invalid or expired reset token."
        );
    }

    // The 10 is called the salt rounds (or cost factor).
    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;

    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;

    await user.save();

    return res.status(200).json({
        success: true,
        message: "Password reset successfully. You can now log in.",
    });
});