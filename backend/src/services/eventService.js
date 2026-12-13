
const Event = require("../models/Event");

const createEvent = async (eventData) => {
    try {
        return await Event.create(eventData);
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

const getUpcomingEvents = async () => {
    return await Event.find({
        date: { $gt: new Date() }
    }).sort({ date: 1 });
};

module.exports = {
    createEvent,
    getUpcomingEvents
};
