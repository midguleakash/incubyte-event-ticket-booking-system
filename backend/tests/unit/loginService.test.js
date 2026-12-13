
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../src/models/User");

const { loginUser } = require("../../src/services/authService");

describe("loginUser service", () => {
    const validCredentials = {
        email: "TEST@example.com",
        password: "Password123!"
    };

    const mockUser = {
        _id: "user123",
        name: "Test User",
        email: "test@example.com",
        password: "hashedPassword",
        role: "user"
    };

    let selectMock;

    beforeEach(() => {
        selectMock = jest.fn().mockResolvedValue(mockUser);

        jest.spyOn(User, "findOne").mockReturnValue({
            select: selectMock
        });

        jest.spyOn(bcrypt, "compare").mockResolvedValue(true);
        jest.spyOn(jwt, "sign").mockReturnValue("mock.jwt.token");
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it("should login successfully with valid credentials", async () => {
        const result = await loginUser(validCredentials);

        expect(result.token).toBe("mock.jwt.token");
        expect(result.user.email).toBe("test@example.com");
    });

    it("should normalize email before searching", async () => {
        await loginUser(validCredentials);

        expect(User.findOne).toHaveBeenCalledWith({
            email: "test@example.com"
        });
    });

    it("should select the password field", async () => {
        await loginUser(validCredentials);

        expect(selectMock).toHaveBeenCalledWith("+password");
    });

    it("should generate JWT with user ID and role", async () => {
        await loginUser(validCredentials);

        expect(jwt.sign).toHaveBeenCalledWith(
            {
                userId: mockUser._id,
                role: mockUser.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );
    });

    it("should reject when user does not exist", async () => {
        selectMock.mockResolvedValue(null);

        await expect(loginUser(validCredentials)).rejects.toMatchObject({
            statusCode: 401
        });

        expect(bcrypt.compare).not.toHaveBeenCalled();
    });

    it("should reject incorrect password", async () => {
        bcrypt.compare.mockResolvedValue(false);

        await expect(loginUser(validCredentials)).rejects.toMatchObject({
            statusCode: 401
        });
    });

    it("should propagate unexpected database errors", async () => {
        const databaseError = new Error("Database unavailable");

        User.findOne.mockImplementation(() => {
            throw databaseError;
        });

        await expect(loginUser(validCredentials)).rejects.toBe(databaseError);
    });
});
