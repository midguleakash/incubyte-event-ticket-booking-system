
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




const cancelBooking = async (bookingId, userId) => {
    // Validate booking ID
    if (!mongoose.Types.ObjectId.isValid(bookingId)) {
        const error = new Error("Invalid booking ID");
        error.statusCode = 400;
        throw error;
    }

    // Find booking and its event
    const booking = await Booking.findById(bookingId).populate("event");

    if (!booking) {
        const error = new Error("Booking not found");
        error.statusCode = 404;
        throw error;
    }

    // Verify booking ownership
    if (booking.user.toString() !== userId.toString()) {
        const error = new Error("You are not authorized to cancel this booking");
        error.statusCode = 403;
        throw error;
    }

    // Prevent duplicate cancellation
    if (booking.status !== "confirmed") {
        const error = new Error("Booking is already cancelled");
        error.statusCode = 400;
        throw error;
    }

    // Check whether event has already started
    if (!booking.event || booking.event.date <= new Date()) {
        const error = new Error("Cannot cancel booking after the event has started");
        error.statusCode = 400;
        throw error;
    }

    // Atomically change status to prevent duplicate seat restoration
    const cancelledBooking = await Booking.findOneAndUpdate(
        {
            _id: bookingId,
            user: userId,
            status: "confirmed"
        },
        {
            $set: { status: "cancelled" }
        },
        {
            returnDocument: "after"
        }
    );

    if (!cancelledBooking) {
        const error = new Error("Booking is already cancelled");
        error.statusCode = 400;
        throw error;
    }

    // Restore the cancelled tickets to event availability
    await Event.findByIdAndUpdate(
        booking.event._id,
        {
            $inc: { seatsAvailable: booking.tickets }
        }
    );

    return cancelledBooking;
};


module.exports = {
    bookTickets,
    getMyBookings,
    cancelBooking
};
