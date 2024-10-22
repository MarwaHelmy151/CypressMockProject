const { defineConfig } = require("cypress");

const browserify = require("@cypress/browserify-preprocessor");
const {
  addCucumberPreprocessorPlugin,
} = require("@badeball/cypress-cucumber-preprocessor");
const {
  preprendTransformerToOptions,
} = require("@badeball/cypress-cucumber-preprocessor/browserify");
require("cypress-mochawesome-reporter/plugin");

async function setupNodeEvents(on, config) {
  await addCucumberPreprocessorPlugin(on, config);

  on(
    "file:preprocessor",
    browserify(preprendTransformerToOptions(config, browserify.defaultOptions))
  );

  require("cypress-mochawesome-reporter/plugin")(on);

  return config;
}

module.exports = defineConfig({
  e2e: {
    defaultCommandTimeout: 20000, // 20 seconds
    reporter: "cypress-mochawesome-reporter",
    video: true,
    env: {
      url: "https://demowebshop.tricentis.com/",
    },
    retries: {
      runMode: 2, // number of retries in run mode
      openMode: 2, // number of retries in open mode
    },
    specPattern: "cypress/integration/examples/BDD_Cucumber/*.feature",
    setupNodeEvents,
  },
});
