
const Event = require("../../src/models/Event");

describe("Event Model", () => {
    const validEvent = {
        eventCode: "EVT001",
        name: "Music Concert",
        venue: "Pune Stadium",
        category: "concert",
        date: new Date("2027-06-15T18:00:00Z"),
        ticketPrice: 500,
        seatsAvailable: 100
    };

    it("should create an event with valid data", async () => {
        const event = new Event(validEvent);

        await expect(event.validate()).resolves.toBeUndefined();
    });

    it("should require eventCode", async () => {
        const event = new Event({
            ...validEvent,
            eventCode: ""
        });

        await expect(event.validate()).rejects.toThrow();
    });

    it("should require event name", async () => {
        const event = new Event({
            ...validEvent,
            name: ""
        });

        await expect(event.validate()).rejects.toThrow();
    });

    it("should reject an invalid category", async () => {
        const event = new Event({
            ...validEvent,
            category: "wedding"
        });

        await expect(event.validate()).rejects.toThrow();
    });

    it("should reject a negative ticket price", async () => {
        const event = new Event({
            ...validEvent,
            ticketPrice: -100
        });

        await expect(event.validate()).rejects.toThrow();
    });

    it("should reject negative available seats", async () => {
        const event = new Event({
            ...validEvent,
            seatsAvailable: -10
        });

        await expect(event.validate()).rejects.toThrow();
    });

    it("should reject fractional available seats", async () => {
        const event = new Event({
            ...validEvent,
            seatsAvailable: 10.5
        });

        await expect(event.validate()).rejects.toThrow();
    });

    it("should require event date", async () => {
        const event = new Event({
            ...validEvent,
            date: null
        });

        await expect(event.validate()).rejects.toThrow();
    });
});
