const { Before, After, AfterStep, Status, setDefaultTimeout } = require('@cucumber/cucumber');
const path = require('node:path');
const { chromium } = require('playwright');

// Increase default timeout from 5000ms to 60000ms since Salesforce page loads and navigation take longer
setDefaultTimeout(60000);

Before(async function () {
  // Code to run before each scenario
    this.browser = await chromium.launch();
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});

After(async function () {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
});
