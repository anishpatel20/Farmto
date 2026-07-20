const User = require("../models/User");
const bcrypt = require("bcryptjs"); // password encryption
const { registerSchema } = require("../validation/registerValidation");


module.exports.registerUser = async (req, res) => {
    try {

        // using joi we can check whether some values are missing or not;
        const { error } = registerSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                field: error.details[0].path[0],
                message: error.details[0].message,
            });
        }

        const { fullname, email, password, role, phone_number } = req.body;

        const existingUser = await User.findOne({ email }); // we can check email is already exist or not 

        if (existingUser) {
            return res.status(400).json({
                field: "email",
                message: "Email already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        console.log(hashedPassword);

        //create new user
        const newUser = await User.create({
            fullName: fullname,    // i required to write this because in the mongodb we can store the key as camelCase
            email,
            password: hashedPassword,
            role,
            phone: phone_number,
        });


        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: newUser._id,
                fullname: newUser.fullname,
                email: newUser.email,
                phone_number: newUser.phone_number,
                role: newUser.role,
            },
        });



        console.log("Received register data:", req.body);


    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

