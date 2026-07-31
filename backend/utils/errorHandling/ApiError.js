class ApiError extends Error {
    constructor(statusCode, message) {
        super(message);

        this.statusCode = statusCode;
        this.success = false;

        // Better stack trace (removes constructor from stack)
        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = ApiError;