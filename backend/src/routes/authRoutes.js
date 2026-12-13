
const express = require("express");
const { body } = require("express-validator");
const { register } = require("../controllers/authController");

const router = express.Router();

router.post(
    "/register",
    [
        body("name")
            .trim()
            .notEmpty()
            .withMessage("Name is required"),

        body("email")
            .trim()
            .isEmail()
            .withMessage("Valid email is required"),

        body("password")
            .isLength({ min: 8 })
            .withMessage("Password must be at least 8 characters")
    ],
    register
);

module.exports = router;
