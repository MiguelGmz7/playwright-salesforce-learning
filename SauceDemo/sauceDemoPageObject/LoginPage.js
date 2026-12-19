const { expect } = require('@playwright/test');

class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = page.locator("#user-name")
        this.password = page.locator("#password")
        this.loginButton = page.locator("#login-button");
        this.infoBanner = page.locator("[data-test='error']"); 
    }

    async navigateDirectly() {
        await this.page.goto("https://www.saucedemo.com/")
    }

    async fillLogin(standard_user, passsword){
        await this.username.fill(standard_user);
        await this.password.fill(passsword);
        await this.loginButton.click();
    }

    async errorMessage(error){
        await expect(this.infoBanner).toContainText(error);
    }

    async validateLogin(){
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
    }
}

module.exports = { LoginPage };