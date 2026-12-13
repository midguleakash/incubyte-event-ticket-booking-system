
const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const { createEventController } = require("../controllers/eventController");

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    adminMiddleware,
    createEventController
);

module.exports = router;
