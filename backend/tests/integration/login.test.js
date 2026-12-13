
const request = require("supertest");
const User = require("../../src/models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const app = require("../../src/app");

describe("POST /api/auth/login", () => {
    const validUser = {
        name: "Test User",
        email: "login@example.com",
        password: "Password123!"
    };

    beforeEach(async () => {
        const hashedPassword = await bcrypt.hash(validUser.password, 12);

        await User.create({
            ...validUser,
            password: hashedPassword
        });
    });

    it("should login successfully with valid credentials", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: validUser.email,
                password: validUser.password
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.token).toBeDefined();
        expect(response.body.data.user.email).toBe(validUser.email);
        expect(response.body.data.user.password).toBeUndefined();
    });

    it("should return a valid JWT token", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: validUser.email,
                password: validUser.password
            });

        const decoded = jwt.verify(
            response.body.data.token,
            process.env.JWT_SECRET
        );

        expect(decoded.userId).toBeDefined();
    });

    it("should reject incorrect passwords", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: validUser.email,
                password: "WrongPassword123!"
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.success).toBe(false);
    });

    it("should reject unregistered email addresses", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "unknown@example.com",
                password: validUser.password
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.success).toBe(false);
    });

    it("should reject missing email", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                password: validUser.password
            });

        expect(response.statusCode).toBe(400);
    });

    it("should reject invalid email format", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "invalid-email",
                password: validUser.password
            });

        expect(response.statusCode).toBe(400);
    });

    it("should reject missing password", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: validUser.email
            });

        expect(response.statusCode).toBe(400);
    });
});
