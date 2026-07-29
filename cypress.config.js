const { defineConfig } = require('cypress')
require('dotenv').config()

module.exports = defineConfig({
  e2e: {
    baseUrl:process.env.ORANGE_BASEURL,
    setupNodeEvents(on, config) {
      config.env = { ...config.env, ...process.env }
      return config
    }
  }
})