# DeoVR E2E: search → open video → play

## QA assignment

- **Task 1 — Bug report:** [Issue #1](https://github.com/arodkina/qa-test-task/issues/1)
- **Task 2 — Test checklist:** [CHECKLIST.md](CHECKLIST.md)
- **Task 3 — E2E test:** this repository (details below)

## About the test

An end-to-end test for [DeoVR](https://deovr.com/): a guest searches for a video, opens the first
free result, starts playback, checks that time is running, then pauses and checks that it stops.

- Scenario: [TEST_SCENARIO.md](TEST_SCENARIO.md)
- How AI was used: [AI_WORKFLOW.md](AI_WORKFLOW.md)

Stack: [Playwright](https://playwright.dev/) + TypeScript, Page Object pattern.

## Requirements

- Node.js 18 or newer
- Google Chrome installed (the test runs in branded Chrome, see "Why Chrome" below)

## Install

```bash
npm ci            # or: npm install
npx playwright install chrome
```

## Run

```bash
npm test                 # headless
npm run test:headed      # with a visible browser window
npm run test:stability   # 5 runs in a row, to catch flaky behaviour
npm run report           # open the HTML report of the last run
```

Use another search query:

```bash
SEARCH_QUERY="Nara autumn" npm test
```

On failure Playwright keeps a trace, a screenshot and a video in `test-results/`.
Open a trace with `npx playwright show-trace test-results/<folder>/trace.zip`.

## Project structure

```
tests/search-and-play.spec.ts   the test, one test.step per scenario step
pages/HomePage.ts               search field on the home page
pages/SearchResultsPage.ts      result cards, free/premium filter
pages/VideoPage.ts              player: play/pause, time display, paywall
playwright.config.ts            base URL, Chrome channel, traces and screenshots
```

## Notes

- **Why Chrome.** Playwright's bundled Chromium has no proprietary codecs (H.264/HEVC), so DeoVR
  video may not play there. The config uses `channel: 'chrome'`.
- **No `<video>` element.** DeoVR draws the video on a WebGL canvas, so the test cannot read
  `video.currentTime`. It checks playback through the player UI instead: the play/pause button
  (`data-testid="play-pause-btn"`) and the time display (`data-testid="time-display"`).
- **Text query only.** A numeric query (for example `2024`) redirects to the video with that internal
  ID instead of showing results.
- **Live site.** Search results change over time; the test does not depend on a specific video, it
  picks the first free result and checks that the opened page matches the clicked card.
- **Bot protection.** If the site starts blocking headless runs, use `npm run test:headed`.
