const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");

const {
    getMyBookingsController
} = require("../controllers/bookingController");

const router = express.Router();

router.get(
    "/me",
    authMiddleware,
    getMyBookingsController
);

module.exports = router;