
const { validationResult } = require("express-validator");
const { registerUser } = require("../../src/services/authService");
const { register } = require("../../src/controllers/authController");

jest.mock("../../src/services/authService");

describe("register controller", () => {
    let req;
    let res;

    beforeEach(() => {
        jest.clearAllMocks();

        req = {
            body: {
                name: "Test User",
                email: "test@example.com",
                password: "Password123!"
            }
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis()
        };
    });

    it("should return 500 for unexpected service errors", async () => {
        registerUser.mockRejectedValue(
            new Error("Database unavailable")
        );

        await register(req, res);

        expect(res.status).toHaveBeenCalledWith(500);

        expect(res.json).toHaveBeenCalledWith({
            success: false,
            message: "Internal server error"
        });
    });

    it("should return 409 for duplicate email errors", async () => {
        const error = new Error("Email is already registered");
        error.statusCode = 409;

        registerUser.mockRejectedValue(error);

        await register(req, res);

        expect(res.status).toHaveBeenCalledWith(409);

        expect(res.json).toHaveBeenCalledWith({
            success: false,
            message: "Email is already registered"
        });
    });
});
