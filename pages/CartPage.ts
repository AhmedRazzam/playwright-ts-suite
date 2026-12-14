import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  private cartItems = () => this.page.getByTestId('inventory-item');
  private checkoutButton = () => this.page.getByTestId('checkout');

  async expectItemCount(count: number): Promise<void> {
    await expect(this.cartItems()).toHaveCount(count);
  }

  async expectItemVisible(name: string): Promise<void> {
    await expect(this.page.getByTestId('inventory-item-name').filter({ hasText: name })).toBeVisible();
  }

  async expectCheckoutAvailable(): Promise<void> {
    await expect(this.checkoutButton()).toBeVisible();
  }
}
