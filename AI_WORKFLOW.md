# AI workflow

## Tool

Claude (claude.ai). It could drive a browser, so it inspected the live DeoVR pages before writing code.

## Key prompts

1. **Plan before code.** I gave the AI the task and asked it to describe the approach first,
   without writing any code. → It proposed the user path, Playwright + TypeScript and a list of
   DeoVR-specific risks to handle.
2. **Build the test from the real page.** I asked it to create the autotest for the scenario.
   → Before writing code it inspected the live DOM, found stable selectors (`data-testid` on the
   player) and generated the test, Page Objects, config, README and scenario.
3. **Teach me, don't just hand it over.** I told it I had never used TypeScript or Playwright and
   needed to understand the code. → It walked me through the setup step by step and explained
   Page Object, auto-waiting and how to read a failed test.
4. **Debug a failure together.** I pasted the output of a failed stability run. → It suggested the
   cause, and I confirmed it myself from the video and trace of the failed run.

## What the AI did well

- Checked the live page before writing code and caught things a generic player test would get wrong:
  no `<video>` element (WebGL canvas), so playback is checked through the player's time display;
  `data-testid` attributes on the player; Premium cards to skip; numeric search queries redirect to
  a video (a search bug I found earlier); bundled Chromium lacks H.264/HEVC, so the test runs in Chrome.
- Produced a readable test: one `test.step` per scenario step, Page Objects, clear assert messages.

## What I checked and fixed myself

- **First run:** passed with no changes.
- **Stability:** the AI's `test:stability` script ran 5 copies in parallel, and 1 of 5 failed at step 5.
  From the video and trace of the failed run I saw the player stuck on its loading screen: five 4K
  streams at once were too much for my connection, the test code was fine. I changed the script
  to `--workers=1`: 5 of 5 passed.
- **Can the test fail?** I changed the expected button title in step 4 to `'Play'`. The test failed
  with `Expected: "Play"`, `Received: "Pause"`, plus a screenshot, video and trace. Then I reverted it.
- **Weak spot:** the big Play button has no `aria-label` or `data-testid`, so it is found by a CSS
  class. This is the most fragile selector; I would ask the developers to add a `data-testid`
  (it is also an accessibility issue).
- **Understanding the code:** I did not accept the generated code as is. I asked the AI to explain
  each part (Page Object, waits, why the test counts as E2E) until I could explain it myself.