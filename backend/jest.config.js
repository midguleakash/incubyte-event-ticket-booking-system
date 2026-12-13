
module.exports = {
    testEnvironment: "node",

    roots: ["<rootDir>/tests"],

    testMatch: [
        "**/*.test.js"
    ],

    setupFilesAfterEnv: [
        "<rootDir>/tests/setup.js"
    ],

    collectCoverageFrom: [
        "src/**/*.js",
        "!src/server.js",
        "!src/config/**"
    ],

    coverageDirectory: "coverage",

    clearMocks: true
};
