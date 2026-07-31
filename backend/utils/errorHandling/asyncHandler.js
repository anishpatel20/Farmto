const asyncHandler = (fn) => {
    return (req, res, next) => {

        // we use promise because it can because it also handles asynchronous and synchronous both functions safely.
        Promise.resolve()
            .then(() => fn(req, res, next))
            .catch(next);
    };
};

module.exports = asyncHandler;