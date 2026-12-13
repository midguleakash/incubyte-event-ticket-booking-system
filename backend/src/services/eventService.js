
const Event = require("../models/Event");
const Booking = require("../models/Booking");
const mongoose = require("mongoose");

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


const searchEvents = async (filters) => {
    const query = {
        date: { $gt: new Date() }
    };

    if (filters.name) {
        query.name = {
            $regex: filters.name,
            $options: "i"
        };
    }

    if (filters.venue) {
        query.venue = {
            $regex: filters.venue,
            $options: "i"
        };
    }

    if (filters.category) {
        query.category = filters.category.toLowerCase();
    }

    if (filters.startDate || filters.endDate) {
        query.date = {
            $gt: new Date(),
            ...(filters.startDate && {
                $gte: new Date(filters.startDate)
            }),
            ...(filters.endDate && {
                $lte: new Date(filters.endDate)
            })
        };
    }

    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
        query.ticketPrice = {};

        if (filters.minPrice !== undefined) {
            query.ticketPrice.$gte = Number(filters.minPrice);
        }

        if (filters.maxPrice !== undefined) {
            query.ticketPrice.$lte = Number(filters.maxPrice);
        }
    }

    return await Event.find(query).sort({ date: 1 });
};


const updateEvent = async (eventId, updateData) => {
    try {
        const updatedEvent = await Event.findByIdAndUpdate(
            eventId,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedEvent) {
            const error = new Error("Event not found");
            error.statusCode = 404;
            throw error;
        }

        return updatedEvent;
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



const deleteEvent = async (eventId) => {

    // Validate event ID
    if (!mongoose.Types.ObjectId.isValid(eventId)) {
        const error = new Error("Invalid event ID");
        error.statusCode = 400;
        throw error;
    }

    // Check whether event exists
    const event = await Event.findById(eventId);

    if (!event) {
        const error = new Error("Event not found");
        error.statusCode = 404;
        throw error;
    }

    // Check whether any booking records exist
    const existingBooking = await Booking.exists({
        event: eventId
    });

    if (existingBooking) {
        const error = new Error(
            "Cannot delete this event because bookings already exist"
        );

        error.statusCode = 409;
        throw error;
    }

    // Delete event
    await Event.findByIdAndDelete(eventId);

    return event;
};




const addSeats = async (eventId, seats) => {
    if (!Number.isInteger(seats) || seats < 1) {
        const error = new Error("Seats must be a positive integer");
        error.statusCode = 400;
        throw error;
    }

    const updatedEvent = await Event.findByIdAndUpdate(
        eventId,
        { $inc: { seatsAvailable: seats } },
        { new: true, runValidators: true }
    );

    if (!updatedEvent) {
        const error = new Error("Event not found");
        error.statusCode = 404;
        throw error;
    }

    return updatedEvent;
};




module.exports = {
    createEvent,
    getUpcomingEvents,
    searchEvents,
    updateEvent,
    deleteEvent,
    addSeats
};
