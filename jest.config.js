/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "jsdom",
  testMatch: ["<rootDir>/src/**/*.test.ts?(x)"],
  testPathIgnorePatterns: ["/node_modules/", "/dist/"],
  transform: {
    "^.+\\.([jt]sx?|mjs)$": "babel-jest",
  },
  transformIgnorePatterns: ["/node_modules/(?!@saltbox/saltbox-frontend-common/)"],
  moduleNameMapper: {
    "^saltbox-filesystem/(.*)$": "<rootDir>/src/$1",
    "^(antd|rc-drawer)/es/(.*)$": "$1/lib/$2",
    "\\.(css|scss)$": "identity-obj-proxy",
  },
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json"],
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  clearMocks: true,
};
