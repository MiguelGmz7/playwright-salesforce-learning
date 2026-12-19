module.exports = {
  sauce: {
    paths: ['SauceDemo/features/**/*.feature'],
    require: ['SauceDemo/sauceDemoPageObject/stepDefinitions/**/*.js'],
  },
  salesforce: {
    paths: ['Salesforce/features/**/*.feature'],
    require: ['Salesforce/salesforcePageObject/Accounts/stepDefinitions/**/*.js'],
  }
};