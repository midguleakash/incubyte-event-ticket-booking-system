
const request = require("supertest");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../../src/models/User");
const app = require("../../src/app");

describe("Event API Integration Tests", () => {
    let adminToken;
    let userToken;

    const validEvent = {
        eventCode: "EVT001",
        name: "Music Concert",
        venue: "Pune Stadium",
        category: "concert",
        date: "2027-06-15T18:00:00.000Z",
        ticketPrice: 500,
        seatsAvailable: 100
    };

    beforeEach(async () => {
        const hashedPassword = await bcrypt.hash("Password123!", 10);

        const admin = await User.create({
            name: "Admin User",
            email: "admin@example.com",
            password: hashedPassword,
            role: "admin"
        });

        const user = await User.create({
            name: "Normal User",
            email: "user@example.com",
            password: hashedPassword,
            role: "user"
        });

        adminToken = jwt.sign(
            {
                userId: admin._id,
                role: admin.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        userToken = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );
    });

    describe("POST /api/events", () => {

        it("should allow admin to create an event", async () => {
            const response = await request(app)
                .post("/api/events")
                .set("Authorization", `Bearer ${adminToken}`)
                .send(validEvent);

            expect(response.statusCode).toBe(201);
            expect(response.body.success).toBe(true);

            const savedEvent = await mongoose.connection
                .collection("events")
                .findOne({ eventCode: "EVT001" });

            expect(savedEvent).not.toBeNull();
            expect(savedEvent.name).toBe("Music Concert");
        });

        it("should reject event creation by a normal user", async () => {
            const response = await request(app)
                .post("/api/events")
                .set("Authorization", `Bearer ${userToken}`)
                .send(validEvent);

            expect(response.statusCode).toBe(403);
        });

        it("should reject event creation without authentication", async () => {
            const response = await request(app)
                .post("/api/events")
                .send(validEvent);

            expect(response.statusCode).toBe(401);
        });

        it("should reject duplicate event codes", async () => {
            await request(app)
                .post("/api/events")
                .set("Authorization", `Bearer ${adminToken}`)
                .send(validEvent);

            const response = await request(app)
                .post("/api/events")
                .set("Authorization", `Bearer ${adminToken}`)
                .send({
                    ...validEvent,
                    name: "Another Concert"
                });

            expect(response.statusCode).toBe(409);
        });

        it("should reject invalid event data", async () => {
            const response = await request(app)
                .post("/api/events")
                .set("Authorization", `Bearer ${adminToken}`)
                .send({
                    ...validEvent,
                    ticketPrice: -100
                });

            expect(response.statusCode).toBe(400);
        });
    });
});
