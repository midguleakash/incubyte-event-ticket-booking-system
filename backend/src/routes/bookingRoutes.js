const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");

const {
    bookTicketsController
} = require("../controllers/bookingController");

const router = express.Router();

router.post(
    "/:id/book",
    authMiddleware,
    bookTicketsController
);

module.exports = router;