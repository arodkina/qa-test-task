import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly searchInput: Locator;

  constructor(private readonly page: Page) {
    this.searchInput = page.getByPlaceholder("I'm looking for...");
  }

  async open() {
    await this.page.goto('/');
  }

  async search(query: string) {
    await this.searchInput.click();
    await this.searchInput.fill(query);
    await this.searchInput.press('Enter');
  }
}
