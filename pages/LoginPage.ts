import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  private username = () => this.page.getByTestId('username');
  private password = () => this.page.getByTestId('password');
  private loginButton = () => this.page.getByTestId('login-button');
  private error = () => this.page.getByTestId('error');

  async open(): Promise<void> {
    await this.page.goto('/');
    await expect(this.loginButton()).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.username().fill(username);
    await this.password().fill(password);
    await this.loginButton().click();
  }

  async expectErrorContains(text: string): Promise<void> {
    await expect(this.error()).toBeVisible();
    await expect(this.error()).toContainText(text);
  }
}
