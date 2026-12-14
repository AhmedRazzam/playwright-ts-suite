import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Login', () => {
  test('valid credentials land on the products page', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('standard_user', 'secret_sauce');

    const inventory = new InventoryPage(page);
    await inventory.expectLoaded();
    await expect(page).toHaveURL(/inventory\.html$/);
  });

  test('wrong password shows the generic credentials error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('standard_user', 'wrong_password');

    await login.expectErrorContains('Username and password do not match');
    await expect(page).toHaveURL(/^https:\/\/www\.saucedemo\.com\/$/);
  });

  test('locked out user is told the account is locked', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('locked_out_user', 'secret_sauce');

    await login.expectErrorContains('locked out');
  });

  test('empty username is rejected with a specific message', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('', 'secret_sauce');

    await login.expectErrorContains('Username is required');
  });

  test('empty password is rejected with a specific message', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('standard_user', '');

    await login.expectErrorContains('Password is required');
  });
});
