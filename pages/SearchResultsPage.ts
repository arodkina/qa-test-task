import { Page, Locator } from '@playwright/test';

export class SearchResultsPage {
  readonly heading: Locator;
  readonly cards: Locator;
  readonly freeCards: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { level: 1, name: 'Search results' });
    this.cards = page.locator('main article');
    // Premium cards carry a crown link to /videos/premium/...; free cards don't.
    this.freeCards = this.cards.filter({
      hasNot: page.locator('a[href*="/videos/premium"]'),
    });
  }

  /** Title link of a card: the link with a title attribute that is not the channel link. */
  titleLink(card: Locator): Locator {
    return card.locator('a[title]:not([href^="/channel"])').first();
  }

  async firstFreeVideo(): Promise<{ title: string; href: string; link: Locator }> {
    const card = this.freeCards.first();
    const link = this.titleLink(card);
    const title = (await link.getAttribute('title')) ?? '';
    const href = (await link.getAttribute('href')) ?? '';
    return { title, href, link };
  }
}
