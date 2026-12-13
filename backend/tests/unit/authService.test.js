
const bcrypt = require("bcryptjs");
const User = require("../../src/models/User");
const { registerUser } = require("../../src/services/authService");

describe("registerUser service", () => {
    const validUser = {
        name: "Test User",
        email: "test@example.com",
        password: "Password123!"
    };

    it("should return 409 when MongoDB detects duplicate email", async () => {
        jest.spyOn(User, "findOne").mockResolvedValue(null);

        jest.spyOn(User, "create").mockRejectedValue({
            code: 11000
        });

        await expect(registerUser(validUser))
            .rejects
            .toMatchObject({
                statusCode: 409,
                message: "Email is already registered"
            });
    });

    it("should throw unexpected database errors", async () => {
        const databaseError = new Error("Database unavailable");

        jest.spyOn(User, "findOne").mockResolvedValue(null);
        jest.spyOn(User, "create").mockRejectedValue(databaseError);

        await expect(registerUser(validUser))
            .rejects
            .toBe(databaseError);
    });

    it("should hash the password before saving the user", async () => {
        jest.spyOn(User, "findOne").mockResolvedValue(null);

        const createSpy = jest.spyOn(User, "create")
            .mockImplementation(async (data) => data);

        await registerUser(validUser);

        const savedUser = createSpy.mock.calls[0][0];

        expect(savedUser.password).not.toBe(validUser.password);

        expect(
            await bcrypt.compare(validUser.password, savedUser.password)
        ).toBe(true);
    });
});
