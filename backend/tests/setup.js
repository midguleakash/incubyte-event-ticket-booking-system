require("dotenv").config();
const mongoose = require("mongoose");
const os = require("os");


const TEST_DB_URI =
    "mongodb://127.0.0.1:27017/event_ticket_booking_test";

beforeAll(async () => {
    console.log("Starting MongoDB test connection...");

    await mongoose.connect(TEST_DB_URI, {
        serverSelectionTimeoutMS: 5000,
        runtimeAdapters: {
            os: os
        }
    });

    console.log("MongoDB test database connected!");
});

afterEach(async () => {
    const collections = mongoose.connection.collections;

    for (const key of Object.keys(collections)) {
        await collections[key].deleteMany({});
    }
});

afterAll(async () => {
    await mongoose.disconnect();
});
