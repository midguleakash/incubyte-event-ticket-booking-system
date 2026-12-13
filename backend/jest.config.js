module.exports = {
    testEnvironment: "node",

    roots: ["<rootDir>/tests"],

    testMatch: [
        "**/*.test.js"
    ],

    collectCoverageFrom: [
        "src/**/*.js",
        "!src/server.js",
        "!src/config/**"
    ],

    coverageDirectory: "coverage",

    clearMocks: true
};