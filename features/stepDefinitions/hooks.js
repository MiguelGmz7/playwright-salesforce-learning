const { Before, After, AfterStep, Status } = require('@cucumber/cucumber');
const path = require('node:path');
const { chromium } = require('playwright');

Before(async function () {
  // Code to run before each scenario
    this.browser = await chromium.launch();
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});

After({tags: "@foo"}, async function () {
  // Code to run after each scenario
  console.log('After scenario hook executed');
});

AfterStep(async function ({ result }) {
  // This hook will be executed after all steps, and take a screenshot on step failure
  if (result.status == Status.FAILED){
    return this.page.screenshot({ path: `screenshots/failed-step-${Date.now()}.png`});
  }
})