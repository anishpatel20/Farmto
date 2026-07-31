const User = require("../models/User");
const bcrypt = require("bcryptjs"); // password encryption
const { registerSchema, loginSchema } = require("../validation/dataValidation");
const asyncHandler = require("../utils/errorHandling/asyncHandler");


//JWT authentication
const generateToken = require("../utils/generateToken");

//Registration api
module.exports.registerUser =  async (req, res) => {
    try {

        // using joi we can check whether some values are missing or not;
        const { error } = registerSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                field: error.details[0].path[0],
                message: error.details[0].message,
            });
        }

        const { fullName, email, password, role, phone } = req.body;

        const existingUser = await User.findOne({ email }); // we can check email is already exist or not 

        if (existingUser) {
            return res.status(400).json({
                field: "email",
                message: "Email already exists",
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
        console.log("Received register data:", req.body);
    }

    catch (error) 
    {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }

};





// Login Api 
module.exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // using joi we can check whether some values are missing or not;
        const { error } = loginSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                field: error.details[0].path[0],
                message: error.details[0].message,
            });
        }

        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Email is not exists",
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                field: "password",
                message: "Invalid email or password",
            });
        }


        // Generate JWT
        const token = generateToken(user._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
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
            },
        });

    }
    catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Server Error",
        });
    }
}


//LogOut
module.exports.logoutUser = (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
    });

    res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
}



//owner detail send to frontend
module.exports.getMe = async (req, res) => {
    res.status(200).json({
        user: req.user,
    });
};