
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const registerUser = async ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
        email: normalizedEmail
    });

    if (existingUser) {
        const error = new Error("Email is already registered");
        error.statusCode = 409;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    try {
        const user = await User.create({
            name,
            email: normalizedEmail,
            password: hashedPassword
        });

        return user;
    } catch (error) {
        // Handle duplicate email if two requests arrive simultaneously.
        if (error.code === 11000) {
            const duplicateError = new Error(
                "Email is already registered"
            );
            duplicateError.statusCode = 409;
            throw duplicateError;
        }

        throw error;
    }
};

module.exports = { registerUser };
