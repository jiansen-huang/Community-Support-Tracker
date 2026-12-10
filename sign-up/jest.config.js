module.exports = {
  testEnvironment: "jsdom",
  collectCoverage: true,
  reporters: [
    "default",
    [
      "jest-junit",
      {
        outputDirectory: "test-results/jest",
        outputName: "junit.xml"
      }
    ]
  ]
};
