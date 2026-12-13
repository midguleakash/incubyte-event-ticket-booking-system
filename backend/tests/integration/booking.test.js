
const request = require("supertest");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = require("../../src/app");
const User = require("../../src/models/User");
const Event = require("../../src/models/Event");
const Booking = require("../../src/models/Booking");

describe("POST /api/events/:id/book", () => {
    let userToken;
    let user;
    let existingEvent;

    const validEvent = {
        eventCode: "BOOK001",
        name: "Music Concert",
        venue: "Pune Stadium",
        category: "concert",
        date: new Date(Date.now() + 86400000 * 10),
        ticketPrice: 500,
        seatsAvailable: 100
    };

    beforeEach(async () => {
        const hashedPassword = await bcrypt.hash("Password123!", 10);

        user = await User.create({
            name: "Test User",
            email: "booking@example.com",
            password: hashedPassword,
            role: "user"
        });

        userToken = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        existingEvent = await Event.create(validEvent);
    });

    it("should allow an authenticated user to book tickets", async () => {
        const response = await request(app)
            .post(`/api/events/${existingEvent._id}/book`)
            .set("Authorization", `Bearer ${userToken}`)
            .send({ tickets: 2 });

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.data.tickets).toBe(2);
        expect(response.body.data.totalPrice).toBe(1000);
        expect(response.body.data.status).toBe("confirmed");

        const updatedEvent = await Event.findById(existingEvent._id);
        expect(updatedEvent.seatsAvailable).toBe(98);

        const savedBooking = await Booking.findOne({
            user: user._id,
            event: existingEvent._id
        });

        expect(savedBooking).not.toBeNull();
        expect(savedBooking.totalPrice).toBe(1000);
    });

    it("should reject booking without authentication", async () => {
        const response = await request(app)
            .post(`/api/events/${existingEvent._id}/book`)
            .send({ tickets: 2 });

        expect(response.statusCode).toBe(401);
    });

    it("should reject zero tickets", async () => {
        const response = await request(app)
            .post(`/api/events/${existingEvent._id}/book`)
            .set("Authorization", `Bearer ${userToken}`)
            .send({ tickets: 0 });

        expect(response.statusCode).toBe(400);

        const updatedEvent = await Event.findById(existingEvent._id);
        expect(updatedEvent.seatsAvailable).toBe(100);
    });

    it("should reject fractional ticket quantities", async () => {
        const response = await request(app)
            .post(`/api/events/${existingEvent._id}/book`)
            .set("Authorization", `Bearer ${userToken}`)
            .send({ tickets: 2.5 });

        expect(response.statusCode).toBe(400);

        const updatedEvent = await Event.findById(existingEvent._id);
        expect(updatedEvent.seatsAvailable).toBe(100);
    });

    it("should reject booking when requested tickets exceed available seats", async () => {
        const response = await request(app)
            .post(`/api/events/${existingEvent._id}/book`)
            .set("Authorization", `Bearer ${userToken}`)
            .send({ tickets: 101 });

        expect(response.statusCode).toBe(400);

        const updatedEvent = await Event.findById(existingEvent._id);
        expect(updatedEvent.seatsAvailable).toBe(100);

        expect(await Booking.countDocuments()).toBe(0);
    });

    it("should reject booking for a past event", async () => {
        const pastEvent = await Event.create({
            ...validEvent,
            eventCode: "PASTBOOK001",
            date: new Date(Date.now() - 86400000)
        });

        const response = await request(app)
            .post(`/api/events/${pastEvent._id}/book`)
            .set("Authorization", `Bearer ${userToken}`)
            .send({ tickets: 2 });

        expect(response.statusCode).toBe(400);

        const unchangedEvent = await Event.findById(pastEvent._id);
        expect(unchangedEvent.seatsAvailable).toBe(100);

        expect(await Booking.countDocuments()).toBe(0);
    });

    it("should return 404 when event does not exist", async () => {
        const nonExistingId = new mongoose.Types.ObjectId();

        const response = await request(app)
            .post(`/api/events/${nonExistingId}/book`)
            .set("Authorization", `Bearer ${userToken}`)
            .send({ tickets: 2 });

        expect(response.statusCode).toBe(404);
    });

    it("should prevent overbooking when simultaneous requests compete for seats", async () => {
        existingEvent.seatsAvailable = 3;
        await existingEvent.save();

        const bookingRequests = await Promise.all([
            request(app)
                .post(`/api/events/${existingEvent._id}/book`)
                .set("Authorization", `Bearer ${userToken}`)
                .send({ tickets: 2 }),

            request(app)
                .post(`/api/events/${existingEvent._id}/book`)
                .set("Authorization", `Bearer ${userToken}`)
                .send({ tickets: 2 })
        ]);

        const successfulBookings = bookingRequests.filter(
            response => response.statusCode === 201
        );

        const failedBookings = bookingRequests.filter(
            response => response.statusCode === 400
        );

        expect(successfulBookings).toHaveLength(1);
        expect(failedBookings).toHaveLength(1);

        const updatedEvent = await Event.findById(existingEvent._id);
        expect(updatedEvent.seatsAvailable).toBe(1);

        expect(await Booking.countDocuments()).toBe(1);
    });



    describe("GET /api/bookings/me", () => {
        it("should return only bookings belonging to the logged-in user", async () => {
            const anotherUser = await User.create({
                name: "Another User",
                email: "another@example.com",
                password: await bcrypt.hash("Password123!", 10),
                role: "user"
            });

            await Booking.create([
                {
                    user: user._id,
                    event: existingEvent._id,
                    tickets: 2,
                    totalPrice: 1000,
                    status: "confirmed"
                },
                {
                    user: anotherUser._id,
                    event: existingEvent._id,
                    tickets: 3,
                    totalPrice: 1500,
                    status: "confirmed"
                }
            ]);

            const response = await request(app)
                .get("/api/bookings/me")
                .set("Authorization", `Bearer ${userToken}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data).toHaveLength(1);
            expect(response.body.data[0].tickets).toBe(2);
        });

        it("should return an empty array when the user has no bookings", async () => {
            const response = await request(app)
                .get("/api/bookings/me")
                .set("Authorization", `Bearer ${userToken}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.data).toEqual([]);
        });

        it("should reject requests without authentication", async () => {
            const response = await request(app)
                .get("/api/bookings/me");

            expect(response.statusCode).toBe(401);
        });
    });




    describe("POST /api/bookings/:id/cancel", () => {

        let anotherUser;
        let anotherUserToken;
        let cancellationBooking;

        beforeEach(async () => {
            anotherUser = await User.create({
                name: "Another User",
                email: "another-cancel@example.com",
                password: await bcrypt.hash("Password123!", 10),
                role: "user"
            });

            anotherUserToken = jwt.sign(
                {
                    userId: anotherUser._id,
                    role: anotherUser.role
                },
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            );

            // Simulate a booking of 2 tickets.
            await Event.findByIdAndUpdate(existingEvent._id, {
                $inc: { seatsAvailable: -2 }
            });

            cancellationBooking = await Booking.create({
                user: user._id,
                event: existingEvent._id,
                tickets: 2,
                totalPrice: 1000,
                status: "confirmed"
            });
        });

        it("should cancel the user's own booking successfully", async () => {
            const response = await request(app)
                .post(`/api/bookings/${cancellationBooking._id}/cancel`)
                .set("Authorization", `Bearer ${userToken}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.status).toBe("cancelled");

            const updatedBooking = await Booking.findById(cancellationBooking._id);
            expect(updatedBooking.status).toBe("cancelled");

            const updatedEvent = await Event.findById(existingEvent._id);
            expect(updatedEvent.seatsAvailable).toBe(100);
        });

        it("should reject cancellation without authentication", async () => {
            const response = await request(app)
                .post(`/api/bookings/${cancellationBooking._id}/cancel`);

            expect(response.statusCode).toBe(401);
        });

        it("should reject cancellation by another user", async () => {
            const response = await request(app)
                .post(`/api/bookings/${cancellationBooking._id}/cancel`)
                .set("Authorization", `Bearer ${anotherUserToken}`);

            expect(response.statusCode).toBe(403);
        });

        it("should reject cancellation after the event has started", async () => {
            await Event.findByIdAndUpdate(existingEvent._id, {
                date: new Date(Date.now() - 86400000)
            });

            const response = await request(app)
                .post(`/api/bookings/${cancellationBooking._id}/cancel`)
                .set("Authorization", `Bearer ${userToken}`);

            expect(response.statusCode).toBe(400);

            const unchangedBooking = await Booking.findById(cancellationBooking._id);
            expect(unchangedBooking.status).toBe("confirmed");

            const unchangedEvent = await Event.findById(existingEvent._id);
            expect(unchangedEvent.seatsAvailable).toBe(98);
        });

        it("should reject cancelling the same booking twice", async () => {
            await request(app)
                .post(`/api/bookings/${cancellationBooking._id}/cancel`)
                .set("Authorization", `Bearer ${userToken}`);

            const response = await request(app)
                .post(`/api/bookings/${cancellationBooking._id}/cancel`)
                .set("Authorization", `Bearer ${userToken}`);

            expect(response.statusCode).toBe(400);

            const updatedEvent = await Event.findById(existingEvent._id);
            expect(updatedEvent.seatsAvailable).toBe(100);
        });

        it("should return 400 for an invalid booking ID", async () => {
            const response = await request(app)
                .post("/api/bookings/invalid-id/cancel")
                .set("Authorization", `Bearer ${userToken}`);

            expect(response.statusCode).toBe(400);
        });

        it("should return 404 when the booking does not exist", async () => {
            const nonExistingId = new mongoose.Types.ObjectId();

            const response = await request(app)
                .post(`/api/bookings/${nonExistingId}/cancel`)
                .set("Authorization", `Bearer ${userToken}`);

            expect(response.statusCode).toBe(404);
        });

    });


});
