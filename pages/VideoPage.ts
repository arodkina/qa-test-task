import { Page, Locator } from '@playwright/test';

/** "01:24" or "1:02:03" -> seconds */
export function toSeconds(text: string): number {
  const parts = text.trim().split(':').map(Number);
  if (parts.some(Number.isNaN)) throw new Error(`Cannot parse time "${text}"`);
  return parts.reduce((acc, p) => acc * 60 + p, 0);
}

export class VideoPage {
  readonly title: Locator;
  /** Big play button shown before the first start. It has no accessible name, so a class selector is used. */
  readonly firstPlayButton: Locator;
  readonly overlay: Locator;
  readonly playPauseButton: Locator;
  readonly currentTime: Locator;
  readonly duration: Locator;
  readonly paywall: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByRole('heading', { level: 1 });
    this.firstPlayButton = page.locator('button[class*="firstPlayBtn"]');
    this.overlay = page.getByTestId('player-overlay');
    this.playPauseButton = page.getByTestId('play-pause-btn');
    const time = page.getByTestId('time-display');
    this.currentTime = time.locator('span').first();
    this.duration = time.locator('span').last();
    this.paywall = page.getByText('Unlock DeoVR Premium');
  }

  /** Controls hide when the mouse is idle; hovering the player brings them back. */
  async showControls() {
    await this.overlay.hover();
  }

  async start() {
    await this.firstPlayButton.click();
  }

  async togglePlayPause() {
    await this.showControls();
    await this.playPauseButton.click();
  }

  async currentSeconds(): Promise<number> {
    return toSeconds((await this.currentTime.textContent()) ?? '');
  }

  async durationSeconds(): Promise<number> {
    return toSeconds((await this.duration.textContent()) ?? '');
  }
}
