// jest.config.cjs
module.exports = {
  testEnvironment: "jsdom",
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest",
  },
  moduleFileExtensions: ["js", "jsx"],
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.cjs"],
  moduleNameMapper: {
    // mock CSS modules and plain CSS
    "\\.(css|less|sass|scss)$": "<rootDir>/__mocks__/styleMock.js",
    // mock images / svgs / other static files
    "\\.(svg|png|jpg|jpeg|gif|webp|avif)$": "<rootDir>/__mocks__/fileMock.js",
  },
};
