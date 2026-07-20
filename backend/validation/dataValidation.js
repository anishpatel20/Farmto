const Joi = require('joi');

module.exports.registerSchema = Joi.object({
    fullName: Joi.string().min(3).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
    role: Joi.string().valid('farmer', 'buyer').required(),
    phone: Joi.string().pattern(/^[0-9]{10}$/).required(),
    
});


module.exports.loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
})
