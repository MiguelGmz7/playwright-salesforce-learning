const { Given, When, Then, And } = require('@cucumber/cucumber')
const { expect } = require('@playwright/test');
const playwirght = require("playwright")
const { chromium } = require('playwright');
const { LoginPage } = require('../../sauceDemoPageObject/LoginPage');

Given('the user is on the Sauce Demo login page', async function () {
  // Write code here that turns the phrase above into concrete actions
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.navigateDirectly();
})

When('the user logs in with username {string} and {string} as password', async function (standard_user, passsword) {
  // Write code here that turns the phrase above into concrete actions
  await this.loginPage.fillLogin(standard_user,passsword);
})

Then('the error {string} is displayed', async function (error) {
  // Write code here that turns the phrase above into concrete actions
  await this.loginPage.errorMessage(error);
})

Then('the user is correctly loged into the app', async function () {
  // Write code here that turns the phrase above into concrete actions
  await this.loginPage.validateLogin();
})

