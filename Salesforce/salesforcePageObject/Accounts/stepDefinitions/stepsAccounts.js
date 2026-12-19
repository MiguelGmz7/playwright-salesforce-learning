const { Given, When, Then, And } = require('@cucumber/cucumber')
const { expect } = require('@playwright/test');
const playwirght = require("playwright")
const { chromium } = require('playwright');
const { AccountPage } = require("../AccountPage");
const { SetupPage } = require("../../Setup/SetupPage");



Given('the user is on the accounts object creation page', async function () {
  // Write code here that turns the phrase above into concrete actions
    this.accountPage = new AccountPage(this.page);
    await this.accountPage.navigateDirectly();
});

When('users selects {string}', async function (raiting) {
  // Write code here that turns the phrase above into concrete actions
    this.raiting = raiting;
    await this.accountPage.clickNew();
    await this.accountPage.fillAccountName("Test - Account");
    await this.accountPage.selectRating(raiting);
    // await this.accountPage.fillSlaExpirationDate("12/31/2024");
    await this.accountPage.clickSave();
});

Then('testing heading is visible', async function () {
  // Write code here that turns the phrase above into concrete actions
    await expect(this.accountPage.getAccountHeading("Test - Account")).toBeVisible();
});

Then('Details tab values exists', async function () {
  // Write code here that turns the phrase above into concrete actions
    await this.accountPage.goToDetails();
    await expect(this.accountPage.getFieldValue(this.raiting)).toBeVisible();
    // await this.accountPage.getFieldValue("12/31/2024") is commented out since the SLA Expiration Date field is not filled in 'When'
});