# Test scenario: guest finds a video, opens it and plays it

**User path:** home page → search → search results → video page → play → pause
**Link:** https://deovr.com/
**Why this path:** it is the most common thing a visitor does on DeoVR, and it crosses the three
core parts of the product: search, the video page and the player. A break anywhere on this path
means the visitor cannot watch anything.

## Preconditions

- Not signed in (guest). A fresh browser context, so there is no saved watch position.
- Desktop Google Chrome, window 1280×800.
- Search query: `Tesla ModelX Autopilot` (text, not a number: numeric queries redirect to the video
  with that internal ID and skip the results page).
- The query returns at least one **free** video (cards with a crown are Premium and are skipped).

## Steps and expected results

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Open https://deovr.com/ | Page loads, the search field "I'm looking for..." is visible |
| 2 | Type the query into the search field and press Enter | URL is `/search?q=…`, heading "Search results" is shown, at least one free video card is listed |
| 3 | Click the title of the first free video card | The video page opens: URL matches the card link, the page heading equals the card title |
| 4 | Click the big Play button on the player | No paywall is shown; the play/pause button changes to "Pause"; the video duration is greater than 0 |
| 5 | Wait a few seconds | The current time in the player grows by at least 2 seconds |
| 6 | Click Pause and wait 2 seconds | The button changes to "Play"; the current time does not change |

## Out of scope

Premium playback, VR mode (needs a headset), signed-in features (likes, watch history, resume).
