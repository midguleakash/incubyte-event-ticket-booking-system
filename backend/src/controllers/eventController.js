
const {
    createEvent,
    getUpcomingEvents,
    searchEvents,
    updateEvent,
    deleteEvent,
    addSeats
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



const searchEventsController = async (req, res) => {
    try {
        const events = await searchEvents(req.query);

        return res.status(200).json({
            success: true,
            count: events.length,
            data: events
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid search filters"
        });
    }
};




const updateEventController = async (req, res) => {
    try {
        const event = await updateEvent(req.params.id, req.body);

        return res.status(200).json({
            success: true,
            message: "Event updated successfully",
            data: event
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};


const deleteEventController = async (req, res) => {
    try {
        await deleteEvent(req.params.id);

        return res.status(200).json({
            success: true,
            message: "Event deleted successfully"
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};



const addSeatsController = async (req, res) => {
    try {
        const event = await addSeats(
            req.params.id,
            req.body.seats
        );

        return res.status(200).json({
            success: true,
            message: "Seats added successfully",
            data: event
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};





module.exports = {
    createEventController,
    getUpcomingEventsController,
    searchEventsController,
    updateEventController,
    deleteEventController,
    addSeatsController
};
