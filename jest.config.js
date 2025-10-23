
module.exports = {
  preset: "ts-jest", 
  testEnvironment: "node",
  testMatch: ["<rootDir>/tests/**/*.test.ts"], 
  moduleFileExtensions: ["ts", "js", "json"], 
  globals: {
    "ts-jest": {
      tsconfig: "<rootDir>/tsconfig.json",
    },
  },
  roots: ["<rootDir>"], 
  modulePaths: ["<rootDir>"], 
};
