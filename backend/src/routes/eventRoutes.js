
const express = require("express");
const userMiddleware = require("../middleware/userMiddleware");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const {
    bookTicketsController
} = require("../controllers/bookingController");
const validateRequest = require("../middleware/validateRequest");

const {
    searchEventValidators
} = require("../validators/eventValidators");


const {
    createEventController,
    getUpcomingEventsController,
    searchEventsController,
    updateEventController,
    deleteEventController,
    addSeatsController
} = require("../controllers/eventController");

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    adminMiddleware,
    createEventController
);


router.get("/", getUpcomingEventsController);

router.get(
    "/search",
    searchEventValidators,
    validateRequest,
    searchEventsController
);


router.put(
    "/:id",
    authMiddleware,
    adminMiddleware,
    updateEventController
);


router.delete(
    "/:id",
    authMiddleware,
    adminMiddleware,
    deleteEventController
);

router.post(
    "/:id/add-seats",
    authMiddleware,
    adminMiddleware,
    addSeatsController
);

router.post(
    "/:id/book",
    authMiddleware,
    userMiddleware,
    bookTicketsController
);

module.exports = router;
