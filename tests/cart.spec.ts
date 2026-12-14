import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Cart', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('standard_user', 'secret_sauce');
  });

  test('badge counts each item added', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addToCart('sauce-labs-backpack');
    await inventory.expectCartCount(1);

    await inventory.addToCart('sauce-labs-bike-light');
    await inventory.expectCartCount(2);
  });

  test('removing the only item clears the badge', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addToCart('sauce-labs-backpack');
    await inventory.expectCartCount(1);

    await inventory.removeFromCart('sauce-labs-backpack');
    await inventory.expectCartEmpty();
  });

  test('cart page lists what was added and offers checkout', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addToCart('sauce-labs-backpack');
    await inventory.addToCart('sauce-labs-bike-light');
    await inventory.openCart();

    const cart = new CartPage(page);
    await cart.expectItemCount(2);
    await cart.expectItemVisible('Sauce Labs Backpack');
    await cart.expectItemVisible('Sauce Labs Bike Light');
    await cart.expectCheckoutAvailable();
  });
});
