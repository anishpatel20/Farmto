const errorMiddleware = (err, req, res, next) => {

    // If statusCode doesn't exist, default to 500
    const statusCode = err.statusCode || 500;

    // If message doesn't exist, use a generic message
    const message = err.message || "Internal Server Error";

    res.status(statusCode).json({
        success: false,
        message,
    });

};

module.exports = errorMiddleware;