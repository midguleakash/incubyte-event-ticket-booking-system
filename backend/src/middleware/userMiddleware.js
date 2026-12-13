const userMiddleware = (req, res, next) => {
    if (req.user.role !== "user") {
        return res.status(403).json({
            success: false,
            message: "Access denied. Only normal users can perform this action."
        });
    }

    next();
};

module.exports = userMiddleware;