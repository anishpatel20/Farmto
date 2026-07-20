const jwt = require("jsonwebtoken");


// this function recived mongodb function 
const generateToken = (id) =>{

    return jwt.sign(
        { id },                  // Payload
        
        process.env.JWT_SECRET,  // Secret Key
        {
            expiresIn: "1d",     // Token expires in 7 days
        }
    );
}

module.exports = generateToken;