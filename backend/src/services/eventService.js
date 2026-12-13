
const Event = require("../models/Event");

const createEvent = async (eventData) => {
    try {
        const event = await Event.create(eventData);
        return event;
    } catch (error) {
        if (error.code === 11000) {
            const duplicateError = new Error("Event code already exists");
            duplicateError.statusCode = 409;
            throw duplicateError;
        }

        if (error.name === "ValidationError") {
            const validationError = new Error(
                Object.values(error.errors)
                    .map((item) => item.message)
                    .join(", ")
            );
            validationError.statusCode = 400;
            throw validationError;
        }

        throw error;
    }
};

module.exports = { createEvent };
