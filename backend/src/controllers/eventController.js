
const {
    createEvent,
    getUpcomingEvents
} = require("../services/eventService");


const createEventController = async (req, res) => {
    try {
        const event = await createEvent(req.body);

        return res.status(201).json({
            success: true,
            message: "Event created successfully",
            data: event
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};



const getUpcomingEventsController = async (req, res) => {
    try {
        const events = await getUpcomingEvents();

        return res.status(200).json({
            success: true,
            count: events.length,
            data: events
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch upcoming events"
        });
    }
};


module.exports = { createEventController ,getUpcomingEventsController};
