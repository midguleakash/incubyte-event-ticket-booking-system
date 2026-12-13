
const { query } = require("express-validator");

const searchEventValidators = [
    query("category")
        .optional()
        .isIn(["concert", "conference", "sports", "theatre"])
        .withMessage("Invalid event category"),

    query("startDate")
        .optional()
        .isISO8601()
        .withMessage("Invalid start date"),

    query("endDate")
        .optional()
        .isISO8601()
        .withMessage("Invalid end date"),

    query("minPrice")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Minimum price cannot be negative"),

    query("maxPrice")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Maximum price cannot be negative"),

    // Validate date range
    query("startDate").custom((value, { req }) => {
        if (
            value &&
            req.query.endDate &&
            new Date(value) > new Date(req.query.endDate)
        ) {
            throw new Error("Start date cannot be after end date");
        }

        return true;
    }),

    // Validate price range
    query("maxPrice").custom((value, { req }) => {
        if (
            value !== undefined &&
            req.query.minPrice !== undefined &&
            Number(value) < Number(req.query.minPrice)
        ) {
            throw new Error(
                "Maximum price cannot be less than minimum price"
            );
        }

        return true;
    })
];

module.exports = {
    searchEventValidators
};
