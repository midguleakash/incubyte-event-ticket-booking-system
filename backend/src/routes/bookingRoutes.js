const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");

const {
    getMyBookingsController,
    cancelBookingController
} = require("../controllers/bookingController");

const router = express.Router();

router.get(
    "/me",
    authMiddleware,
    getMyBookingsController
);

router.post(
    "/:id/cancel",
    authMiddleware,
    cancelBookingController
);


module.exports = router;