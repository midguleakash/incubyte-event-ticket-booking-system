
const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../../src/app");

describe("POST /api/auth/register", () => {

    const validUser = {
        name: "Akash Midgule",
        email: "akash@example.com",
        password: "Password123!"
    };

    it("should register a new user successfully", async () => {

        const response = await request(app)
            .post("/api/auth/register")
            .send(validUser);

        expect(response.statusCode).toBe(201);

        expect(response.body.success).toBe(true);

        expect(response.body.data.name).toBe(validUser.name);

        expect(response.body.data.email).toBe(validUser.email);

        expect(response.body.data.role).toBe("user");

        expect(response.body.data.password).toBeUndefined();

        const savedUser = await mongoose.connection
            .collection("users")
            .findOne({ email: validUser.email });

        expect(savedUser).not.toBeNull();

        expect(savedUser.password).not.toBe(validUser.password);
    });


    it("should reject duplicate email addresses", async () => {

        await request(app)
            .post("/api/auth/register")
            .send(validUser);

        const response = await request(app)
            .post("/api/auth/register")
            .send(validUser);

        expect(response.statusCode).toBe(409);

        expect(response.body.success).toBe(false);

    });


    it("should reject registration without a name", async () => {

        const { name, ...userWithoutName } = validUser;

        const response = await request(app)
            .post("/api/auth/register")
            .send(userWithoutName);

        expect(response.statusCode).toBe(400);

    });


    it("should reject invalid email addresses", async () => {

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                ...validUser,
                email: "invalid-email"
            });

        expect(response.statusCode).toBe(400);

    });


    it("should reject registration without a password", async () => {

        const { password, ...userWithoutPassword } = validUser;

        const response = await request(app)
            .post("/api/auth/register")
            .send(userWithoutPassword);

        expect(response.statusCode).toBe(400);

    });


    it("should reject passwords shorter than 8 characters", async () => {

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                ...validUser,
                password: "1234567"
            });

        expect(response.statusCode).toBe(400);

    });

});
