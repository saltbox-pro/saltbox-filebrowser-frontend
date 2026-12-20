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
    "^react$": "<rootDir>/node_modules/react",
    "^react/(.*)$": "<rootDir>/node_modules/react/$1",
    "^react-dom$": "<rootDir>/node_modules/react-dom",
    "^react-dom/(.*)$": "<rootDir>/node_modules/react-dom/$1",
    "^mobx$": "<rootDir>/node_modules/mobx",
    "^i18next$": "<rootDir>/node_modules/i18next",
    "^react-i18next$": "<rootDir>/node_modules/react-i18next",
    "^saltbox-filesystem/(.*)$": "<rootDir>/src/$1",
    "^(antd|rc-drawer)/es/(.*)$": "$1/lib/$2",
    "\\.(css|scss)$": "identity-obj-proxy",
  },
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json"],
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  clearMocks: true,
};
