import { Page, expect } from '@playwright/test';

export class InventoryPage {
  constructor(private readonly page: Page) {}

  private title = () => this.page.getByTestId('title');
  private cartBadge = () => this.page.getByTestId('shopping-cart-badge');
  private cartLink = () => this.page.getByTestId('shopping-cart-link');

  async expectLoaded(): Promise<void> {
    await expect(this.title()).toHaveText('Products');
  }

  async addToCart(slug: string): Promise<void> {
    await this.page.getByTestId(`add-to-cart-${slug}`).click();
  }

  async removeFromCart(slug: string): Promise<void> {
    await this.page.getByTestId(`remove-${slug}`).click();
  }

  async expectCartCount(count: number): Promise<void> {
    await expect(this.cartBadge()).toHaveText(String(count));
  }

  async expectCartEmpty(): Promise<void> {
    await expect(this.cartBadge()).toHaveCount(0);
  }

  async openCart(): Promise<void> {
    await this.cartLink().click();
  }
}
