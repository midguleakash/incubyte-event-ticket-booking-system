
const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");


const {
    createEventController,
    getUpcomingEventsController,
    searchEventsController,
    updateEventController,
    deleteEventController
} = require("../controllers/eventController");

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    adminMiddleware,
    createEventController
);


router.get("/", authMiddleware, getUpcomingEventsController);

router.get(
    "/search",
    authMiddleware,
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

module.exports = router;
