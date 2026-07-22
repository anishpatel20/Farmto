const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports.protect = async (req, res, next) => {

    try {


        //Step 4: Read the cookie
        const token = req.cookies.token;

        //Step 5: Check if the token exists
        if (!token) {
            return res.status(401).json({
                message: "Not authorized. Please login.",
            });
        }

        //Step 6: Verify the token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );


        //Step 7: Find the user
        const user = await User.findById(decoded.id).select("-password"); // .select("-password"); , without this password also will come , so i don't want to expost the password

        //Step 8: Attach the user
        
        //Now every controller after this middleware can access: req.user
        req.user = user;

        //Step 9: Continue the request
        next();
    }
    catch (error) {

        return res.status(401).json({
            message: "Invalid or expired token",
        });

    }

}