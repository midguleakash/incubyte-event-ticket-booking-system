const { 
    bookTickets,
    getMyBookings,
    cancelBooking
 } = require("../services/bookingService");

const bookTicketsController = async (req, res) => {
    try {
        const booking = await bookTickets(
            req.params.id,
            req.user.userId,
            req.body.tickets
        );

        return res.status(201).json({
            success: true,
            message: "Tickets booked successfully",
            data: booking
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};



const getMyBookingsController = async (req, res) => {
    try {
        const bookings = await getMyBookings(req.user.userId);

        return res.status(200).json({
            success: true,
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch bookings"
        });
    }
};



const cancelBookingController = async (req, res) => {
    try {
        const booking = await cancelBooking(
            req.params.id,
            req.user.userId
        );

        return res.status(200).json({
            success: true,
            message: "Booking cancelled successfully",
            data: booking
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};



module.exports = {
    bookTicketsController,
    getMyBookingsController,
    cancelBookingController
};