
const mongoose = require("mongoose");
const Event = require("../models/Event");
const Booking = require("../models/Booking");

const bookTickets = async (eventId, userId, tickets) => {
    // Validate ticket quantity
    if (!Number.isInteger(tickets) || tickets < 1) {
        const error = new Error("Tickets must be a positive integer");
        error.statusCode = 400;
        throw error;
    }

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
        const error = new Error("Invalid event ID");
        error.statusCode = 400;
        throw error;
    }

    // Atomically reserve seats to prevent overbooking
    const event = await Event.findOneAndUpdate(
        {
            _id: eventId,
            date: { $gt: new Date() },
            seatsAvailable: { $gte: tickets }
        },
        {
            $inc: { seatsAvailable: -tickets }
        },
        {
            new: true
        }
    );

    if (!event) {
        const existingEvent = await Event.findById(eventId);

        if (!existingEvent) {
            const error = new Error("Event not found");
            error.statusCode = 404;
            throw error;
        }

        if (existingEvent.date <= new Date()) {
            const error = new Error("Cannot book tickets for a past event");
            error.statusCode = 400;
            throw error;
        }

        const error = new Error("Not enough seats available");
        error.statusCode = 400;
        throw error;
    }

    try {
        // Save booking after seats have been reserved
        const booking = await Booking.create({
            user: userId,
            event: event._id,
            tickets,
            totalPrice: event.ticketPrice * tickets,
            bookedAt: new Date(),
            status: "confirmed"
        });

        return booking;
    } catch (error) {
        // Restore seats if booking creation fails
        await Event.findByIdAndUpdate(eventId, {
            $inc: { seatsAvailable: tickets }
        });

        throw error;
    }
};



const getMyBookings = async (userId) => {
    return await Booking.find({ user: userId })
        .populate("event", "eventCode name venue category date ticketPrice")
        .sort({ bookedAt: -1 });
};


module.exports = {
    bookTickets,
    getMyBookings
};
