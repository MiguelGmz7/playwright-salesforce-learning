const { Given, When, Then, And } = require('@cucumber/cucumber')
const { expect } = require('@playwright/test');
const playwirght = require("playwright")
const { chromium } = require('playwright');
const { LoginPage } = require('../../sauceDemoPageObject/LoginPage');

Given('the user is on the Sauce Demo login page', async () => {
  // Write code here that turns the phrase above into concrete actions
  this.browser = await chromium.launch();
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();

  this.loginPage = new LoginPage(this.page);
  await this.loginPage.navigateDirectly();
})

When('the user logs in with username {string} and {string} as password', async (standard_user, passsword) => {
  // Write code here that turns the phrase above into concrete actions
  await this.loginPage.fillLogin(standard_user,passsword);
})

Then('the error {string} is displayed', async (error) => {
  // Write code here that turns the phrase above into concrete actions
  await this.loginPage.errorMessage(error);
})

