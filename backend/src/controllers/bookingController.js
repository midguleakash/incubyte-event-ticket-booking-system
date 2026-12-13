const { bookTickets } = require("../services/bookingService");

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

module.exports = {
    bookTicketsController
};