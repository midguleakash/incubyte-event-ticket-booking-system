
const mongoose = require("mongoose");
const Booking = require("../../src/models/Booking");

describe("Booking Model Unit Tests", () => {
    const validBooking = {
        user: new mongoose.Types.ObjectId(),
        event: new mongoose.Types.ObjectId(),
        tickets: 2,
        totalPrice: 1000,
        bookedAt: new Date(),
        status: "confirmed"
    };

    it("should create a valid booking", async () => {
        const booking = new Booking(validBooking);

        await expect(booking.validate()).resolves.toBeUndefined();
    });

    it("should require a user", async () => {
        const booking = new Booking({
            ...validBooking,
            user: undefined
        });

        await expect(booking.validate()).rejects.toThrow();
    });

    it("should require an event", async () => {
        const booking = new Booking({
            ...validBooking,
            event: undefined
        });

        await expect(booking.validate()).rejects.toThrow();
    });

    it("should require tickets", async () => {
        const booking = new Booking({
            ...validBooking,
            tickets: undefined
        });

        await expect(booking.validate()).rejects.toThrow();
    });

    it("should reject zero tickets", async () => {
        const booking = new Booking({
            ...validBooking,
            tickets: 0
        });

        await expect(booking.validate()).rejects.toThrow();
    });

    it("should reject fractional tickets", async () => {
        const booking = new Booking({
            ...validBooking,
            tickets: 2.5
        });

        await expect(booking.validate()).rejects.toThrow();
    });

    it("should require total price", async () => {
        const booking = new Booking({
            ...validBooking,
            totalPrice: undefined
        });

        await expect(booking.validate()).rejects.toThrow();
    });

    it("should reject negative total price", async () => {
        const booking = new Booking({
            ...validBooking,
            totalPrice: -100
        });

        await expect(booking.validate()).rejects.toThrow();
    });

    it("should only allow confirmed or cancelled status", async () => {
        const booking = new Booking({
            ...validBooking,
            status: "pending"
        });

        await expect(booking.validate()).rejects.toThrow();
    });
});
