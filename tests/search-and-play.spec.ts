import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { VideoPage } from '../pages/VideoPage';

// Text query on purpose: a purely numeric query is redirected to the video with that internal ID
// (known DeoVR behaviour), which would skip the search results page.
const QUERY = process.env.SEARCH_QUERY ?? 'Tesla ModelX Autopilot';

test.describe('Guest: find a video, open it and play it', () => {
  test('search → open free video → play → pause', async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);
    const video = new VideoPage(page);

    await test.step('1. Open the home page', async () => {
      await home.open();
      await expect(home.searchInput).toBeVisible();
    });

    await test.step('2. Search for the query', async () => {
      await home.search(QUERY);
      await expect(page).toHaveURL(/\/search\?q=/);
      await expect(results.heading).toBeVisible();
      await expect(results.freeCards.first()).toBeVisible();
    });

    const picked = await test.step('3. Open the first free video', async () => {
      const first = await results.firstFreeVideo();
      expect(first.title, 'card has a title').not.toBe('');
      expect(first.href, 'card links to a video page').toMatch(/^\/[a-z0-9]+$/);
      await first.link.click();
      await expect(page).toHaveURL(new RegExp(`${first.href}(\\?|$)`));
      await expect(video.title).toHaveText(first.title);
      return first;
    });

    await test.step('4. Start playback', async () => {
      await video.start();
      await expect(video.paywall, 'free video must not show the paywall').toBeHidden();
      await expect(video.playPauseButton).toHaveAttribute('title', 'Pause');
      expect(await video.durationSeconds(), 'duration is known').toBeGreaterThan(0);
    });

    await test.step('5. Time is running', async () => {
      const start = await video.currentSeconds();
      await expect
        .poll(() => video.currentSeconds(), { timeout: 15_000, message: `time should grow past ${start + 2}s` })
        .toBeGreaterThanOrEqual(start + 2);
    });

    await test.step('6. Pause stops the time', async () => {
      await video.togglePlayPause();
      await expect(video.playPauseButton).toHaveAttribute('title', 'Play');
      const pausedAt = await video.currentSeconds();
      // A fixed wait is intentional here: we must let time pass to prove that nothing changes.
      await page.waitForTimeout(2_000);
      expect(await video.currentSeconds(), `"${picked.title}" stays paused`).toBe(pausedAt);
    });
  });
});
