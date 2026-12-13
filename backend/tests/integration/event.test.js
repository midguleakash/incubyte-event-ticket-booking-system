const Event = require("../../src/models/Event");
const request = require("supertest");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Booking = require("../../src/models/Booking");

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


    describe("GET /api/events", () => {
        it("should return all upcoming events", async () => {
            const upcomingEvent = {
                ...validEvent,
                eventCode: "UPCOMING001",
                name: "Upcoming Concert",
                date: new Date(Date.now() + 86400000 * 10)
            };

            await Event.create(upcomingEvent);

            const response = await request(app)
                .get("/api/events")
                .set("Authorization", `Bearer ${adminToken}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data).toHaveLength(1);
            expect(response.body.data[0].eventCode).toBe("UPCOMING001");
        });

        it("should not return past events", async () => {
            await Event.create({
                ...validEvent,
                eventCode: "PAST001",
                date: new Date(Date.now() - 86400000 * 10)
            });

            await Event.create({
                ...validEvent,
                eventCode: "FUTURE001",
                date: new Date(Date.now() + 86400000 * 10)
            });

            const response = await request(app)
                .get("/api/events")
                .set("Authorization", `Bearer ${adminToken}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.data).toHaveLength(1);
            expect(response.body.data[0].eventCode).toBe("FUTURE001");
        });

        it("should return an empty array when no upcoming events exist", async () => {
            const response = await request(app)
                .get("/api/events")
                .set("Authorization", `Bearer ${adminToken}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data).toEqual([]);
        });

        it("should allow viewing events without authentication", async () => {
            const response = await request(app)
                .get("/api/events");

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
        });
    });


    describe("GET /api/events/search", () => {
        beforeEach(async () => {
            await Event.create([
                {
                    ...validEvent,
                    eventCode: "SEARCH001",
                    name: "Rock Music Concert",
                    venue: "Pune Stadium",
                    category: "concert",
                    date: new Date(Date.now() + 86400000 * 10),
                    ticketPrice: 1000
                },
                {
                    ...validEvent,
                    eventCode: "SEARCH002",
                    name: "Tech Conference",
                    venue: "Mumbai Convention Center",
                    category: "conference",
                    date: new Date(Date.now() + 86400000 * 20),
                    ticketPrice: 2000
                },
                {
                    ...validEvent,
                    eventCode: "SEARCH003",
                    name: "Football Match",
                    venue: "Pune Sports Ground",
                    category: "sports",
                    date: new Date(Date.now() + 86400000 * 30),
                    ticketPrice: 500
                }
            ]);
        });

        it("should search events by name", async () => {
            const response = await request(app)
                .get("/api/events/search?name=Rock")
                .set("Authorization", `Bearer ${adminToken}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.data).toHaveLength(1);
            expect(response.body.data[0].name).toBe("Rock Music Concert");
        });

        it("should search events by venue", async () => {
            const response = await request(app)
                .get("/api/events/search?venue=Mumbai")
                .set("Authorization", `Bearer ${adminToken}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.data).toHaveLength(1);
            expect(response.body.data[0].venue).toBe("Mumbai Convention Center");
        });

        it("should filter events by category", async () => {
            const response = await request(app)
                .get("/api/events/search?category=concert")
                .set("Authorization", `Bearer ${adminToken}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.data).toHaveLength(1);
            expect(response.body.data[0].category).toBe("concert");
        });

        it("should filter events by minimum and maximum price", async () => {
            const response = await request(app)
                .get("/api/events/search?minPrice=500&maxPrice=1500")
                .set("Authorization", `Bearer ${adminToken}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.data).toHaveLength(2);
        });

        it("should return an empty array when no events match", async () => {
            const response = await request(app)
                .get("/api/events/search?name=NonExistingEvent")
                .set("Authorization", `Bearer ${adminToken}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.data).toEqual([]);
        });

        it("should allow searching events without authentication", async () => {
            const response = await request(app)
                .get("/api/events/search?category=concert");

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
        });
    });



    describe("PUT /api/events/:id", () => {
        let existingEvent;

        beforeEach(async () => {
            existingEvent = await Event.create(validEvent);
        });

        it("should allow admin to update an event", async () => {
            const response = await request(app)
                .put(`/api/events/${existingEvent._id}`)
                .set("Authorization", `Bearer ${adminToken}`)
                .send({
                    name: "Updated Music Concert",
                    ticketPrice: 800
                });

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.name).toBe("Updated Music Concert");
            expect(response.body.data.ticketPrice).toBe(800);

            const updatedEvent = await Event.findById(existingEvent._id);
            expect(updatedEvent.name).toBe("Updated Music Concert");
            expect(updatedEvent.ticketPrice).toBe(800);
        });

        it("should reject event update by a normal user", async () => {
            const response = await request(app)
                .put(`/api/events/${existingEvent._id}`)
                .set("Authorization", `Bearer ${userToken}`)
                .send({ name: "Updated Concert" });

            expect(response.statusCode).toBe(403);
        });

        it("should reject event update without authentication", async () => {
            const response = await request(app)
                .put(`/api/events/${existingEvent._id}`)
                .send({ name: "Updated Concert" });

            expect(response.statusCode).toBe(401);
        });

        it("should reject updating an event with an existing eventCode", async () => {
            await Event.create({
                ...validEvent,
                eventCode: "EVT002",
                name: "Another Event"
            });

            const response = await request(app)
                .put(`/api/events/${existingEvent._id}`)
                .set("Authorization", `Bearer ${adminToken}`)
                .send({ eventCode: "EVT002" });

            expect(response.statusCode).toBe(409);
        });

        it("should reject invalid event data", async () => {
            const response = await request(app)
                .put(`/api/events/${existingEvent._id}`)
                .set("Authorization", `Bearer ${adminToken}`)
                .send({ ticketPrice: -100 });

            expect(response.statusCode).toBe(400);
        });

        it("should return 404 when event does not exist", async () => {
            const nonExistingId = new mongoose.Types.ObjectId();

            const response = await request(app)
                .put(`/api/events/${nonExistingId}`)
                .set("Authorization", `Bearer ${adminToken}`)
                .send({ name: "Updated Concert" });

            expect(response.statusCode).toBe(404);
        });
    });




    describe("DELETE /api/events/:id", () => {
        let existingEvent;

        beforeEach(async () => {
            existingEvent = await Event.create(validEvent);
        });

        it("should allow admin to delete an event", async () => {
            const response = await request(app)
                .delete(`/api/events/${existingEvent._id}`)
                .set("Authorization", `Bearer ${adminToken}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.message).toBe("Event deleted successfully");

            const deletedEvent = await Event.findById(existingEvent._id);
            expect(deletedEvent).toBeNull();
        });

        it("should reject event deletion by a normal user", async () => {
            const response = await request(app)
                .delete(`/api/events/${existingEvent._id}`)
                .set("Authorization", `Bearer ${userToken}`);

            expect(response.statusCode).toBe(403);
        });

        it("should reject event deletion without authentication", async () => {
            const response = await request(app)
                .delete(`/api/events/${existingEvent._id}`);

            expect(response.statusCode).toBe(401);
        });

        it("should return 404 when event does not exist", async () => {
            const nonExistingId = new mongoose.Types.ObjectId();

            const response = await request(app)
                .delete(`/api/events/${nonExistingId}`)
                .set("Authorization", `Bearer ${adminToken}`);

            expect(response.statusCode).toBe(404);
            expect(response.body.message).toBe("Event not found");
        });

        it("should prevent deleting an event that has bookings", async () => {
            const user = await User.findOne({ email: "user@example.com" });

            await Booking.create({
                user: user._id,
                event: existingEvent._id,
                tickets: 2,
                totalPrice: 1000,
                status: "confirmed"
            });

            const response = await request(app)
                .delete(`/api/events/${existingEvent._id}`)
                .set("Authorization", `Bearer ${adminToken}`);

            expect(response.statusCode).toBe(409);

            const event = await Event.findById(existingEvent._id);
            const booking = await Booking.findOne({ event: existingEvent._id });

            expect(event).not.toBeNull();
            expect(booking).not.toBeNull();
        });
    });



    describe("POST /api/events/:id/add-seats", () => {
        let existingEvent;

        beforeEach(async () => {
            existingEvent = await Event.create(validEvent);
        });

        it("should allow admin to add seats to an event", async () => {
            const response = await request(app)
                .post(`/api/events/${existingEvent._id}/add-seats`)
                .set("Authorization", `Bearer ${adminToken}`)
                .send({ seats: 50 });

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.seatsAvailable).toBe(150);

            const updatedEvent = await Event.findById(existingEvent._id);
            expect(updatedEvent.seatsAvailable).toBe(150);
        });

        it("should reject adding seats by a normal user", async () => {
            const response = await request(app)
                .post(`/api/events/${existingEvent._id}/add-seats`)
                .set("Authorization", `Bearer ${userToken}`)
                .send({ seats: 50 });

            expect(response.statusCode).toBe(403);
        });

        it("should reject adding seats without authentication", async () => {
            const response = await request(app)
                .post(`/api/events/${existingEvent._id}/add-seats`)
                .send({ seats: 50 });

            expect(response.statusCode).toBe(401);
        });

        it("should reject zero or negative seats", async () => {
            const response = await request(app)
                .post(`/api/events/${existingEvent._id}/add-seats`)
                .set("Authorization", `Bearer ${adminToken}`)
                .send({ seats: 0 });

            expect(response.statusCode).toBe(400);

            const unchangedEvent = await Event.findById(existingEvent._id);
            expect(unchangedEvent.seatsAvailable).toBe(100);
        });

        it("should reject fractional seats", async () => {
            const response = await request(app)
                .post(`/api/events/${existingEvent._id}/add-seats`)
                .set("Authorization", `Bearer ${adminToken}`)
                .send({ seats: 2.5 });

            expect(response.statusCode).toBe(400);
        });

        it("should return 404 when event does not exist", async () => {
            const nonExistingId = new mongoose.Types.ObjectId();

            const response = await request(app)
                .post(`/api/events/${nonExistingId}/add-seats`)
                .set("Authorization", `Bearer ${adminToken}`)
                .send({ seats: 50 });

            expect(response.statusCode).toBe(404);
        });
    });


    describe("DELETE /api/events/:id", () => {

        it("should prevent deleting an event that has bookings", async () => {
            // Create an event.
            // Create a booking linked to that event.
            // Send DELETE request using an admin token.

            // Expected:
            // status 409
            // Event should still exist.
            // Booking should still exist.
        });

        it("should delete an event if it has no bookings", async () => {
            // Create an event without bookings.
            // Send DELETE request using an admin token.

            // Expected:
            // status 200
            // Event should no longer exist.
        });

    });


});
