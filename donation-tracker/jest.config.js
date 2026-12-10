module.exports = {
    testEnvironment: "jsdom",
    reporters: [
        "default",
        ["jest-junit", { outputDirectory: "test-results/jest", outputName: "junit.xml" }],
    ],
};