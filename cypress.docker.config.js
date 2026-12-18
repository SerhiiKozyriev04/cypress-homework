
module.exports = {
  e2e: {
    baseUrl: "https://example.cypress.io",
    specPattern: "cypress/e2e/firstTest.cy.js",
  },

  viewportWidth: 1280,
  viewportHeight: 720,

  defaultCommandTimeout: 10000,

  video: false,

  reporter: "spec",
};
