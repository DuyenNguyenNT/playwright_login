import { expect } from "@playwright/test";
import { Page, Locator } from "@playwright/test";
export class LoginPage {
  private page: Page;
  private usernameInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;
  private errorMessage: Locator;
  private errorMessageUser: Locator;
  private errorMessagePass: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('//p[contains(@class,"oxd-alert-content-text")]');
    this.errorMessageUser = page.locator('//input[@name="username"]/parent::div/following-sibling::span[contains(@class,"oxd-input-field-error-message")]');
    this.errorMessagePass = page.locator('//input[@name="username"]/following::span[contains(@class,"oxd-input-field-error-message")]');
  }

  async goto() {
    await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginSuccess() {
    await expect(this.page).toHaveURL(/dashboard/);
  }
async loginFailurecredentials(errorexpectedText: string) {
    await expect(this.errorMessage).toHaveText(errorexpectedText);
  }
async loginFailureusername(missingField: string, errorexpectedText: string) {
  switch (missingField) {
    case 'username':
      await expect(this.errorMessageUser).toHaveText(errorexpectedText);
      break;  
    case 'password':
      await expect(this.errorMessagePass).toHaveText(errorexpectedText);
      break;
    case 'userpw':
    await expect(this.errorMessageUser).toHaveText(errorexpectedText);
    await expect(this.errorMessagePass).toHaveText(errorexpectedText);
      break;
  }
}

}