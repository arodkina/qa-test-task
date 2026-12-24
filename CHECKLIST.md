# Task 2 — Test checklist: DeoVR video page

**Page:** the video watch page, e.g. [deovr.com/03tsm](https://deovr.com/03tsm) (Tesla ModelX Autopilot POV, a free video). Premium videos open on the same page; only the player's behaviour differs (paywall).

**Why this page:** it is the core of the product — the key point for watching content and converting users to Premium, and one page combines the player, the paywall, user input and SEO. That is why a failure here costs the most, and it is where I found the most bugs in Task 1.

## Priority principles

- **P1 High** — checks of critical scenarios related to the product's core functionality, monetization and security. Run first in regression testing.
- **P2 Medium** — important scenarios: a failure noticeably degrades the experience, but core viewing remains available.
- **P3 Low** — things the user doesn't see on the page itself or does rarely: a failure has a workaround or shows up indirectly.

Priority here means the order of checking, not the severity of a defect found: not every defect found in a P1 check blocks a release.

## Checklist

| # | Check | Expected result | Priority | Comment |
| --- | --- | --- | --- | --- |
| 1 | Free video playback: Play, Pause, Resume (guest and signed-in user) | The video starts, time is running, picture and sound are present; Pause stops it, Resume continues from the same point | **P1** | The page's core function: without it the product does not serve its purpose for any user. |
| 2 | Access to a Premium video without a subscription: UI and direct request of the video stream (DevTools → Network) | The UI shows the paywall, Get Premium leads to /join; a user without a subscription cannot access the protected video stream bypassing the paywall | **P1** | Direct revenue. A paywall in the UI does not guarantee protection: if the stream is directly accessible, paid content is watched for free. |
| 3 | Moving from a free video to a Premium one without a subscription (Next Video, related video, autoplay) | Paywall, same as on direct opening; the paid video does not start playing | **P1** | The page does not reload on the transition, so the access check is easy to miss on the browser side. |
| 4 | Premium video for a subscriber | The video plays successfully, no paywall is shown | **P1** | A paying user doesn't get what they paid for: risk of refunds and churn. |
| 5 | Unstable network and connection recovery (throttling and offline in DevTools) | A loading indicator is shown while buffering, the player never hangs forever; after the network recovers, the video continues without a page reload | **P1** | High-resolution VR video raises bandwidth requirements, so correct handling of network failures is especially important. |
| 6 | Entering VR mode: "Play in VR" in the headset browser (Quest) | VR mode opens, the video starts and can be controlled in the headset | **P1** | The key scenario of a VR platform; on desktop a failure is invisible, so it's easy to miss in regression. |
| 7 | Picture correctness: projections and formats (180°, 360°, stereo 3D SBS) on a regular screen and in the headset | Correct projection, orientation and stereoscopic rendering for the video format and viewing mode; on a regular screen, dragging with the mouse rotates the view | **P1** | A wrong projection makes the video unwatchable, even though it technically plays. |
| 8 | Comment with HTML and `<script>` (Stored XSS) | User input is handled safely, the injected script runs neither for the comment author nor for other viewers | **P1** | Stored XSS is a potential threat to account security and user data. |
| 9 | Video loading error (block the stream request in DevTools) | A clear error message is shown, the user can retry playback; no endless loading | P2 | Without a message the user doesn't understand what happened or what to do; network and CDN failures are inevitable. |
| 10 | Manual quality change | The video plays in the selected quality, the position and playback state are kept | P2 | The video plays by default; a failure only affects those who change quality manually. |
| 11 | Moving to another video (related video, Next Video) | The URL, title, likes and comments update; the previous video's sound stops | P2 | Without a page reload the previous video's data may stay on screen, and the user will see the previous video's comments or counters. |
| 12 | Seeking (progress bar, ←/→ arrows, timestamps in the description) | Playback continues from the selected position, audio and video stay in sync | P2 | Basic control: a failure gets in the way but does not block viewing. |
| 13 | End of video and reopening it | At the end a replay or next-video button is visible, the player doesn't stay black without controls; on reopening, an unfinished video resumes from the saved position, a fully watched one starts from 00:00 | P2 | Affects everyone who finished a video; looks like a breakage but can be worked around by seeking. |
| 14 | Responsiveness on typical mobile widths and tablet | The player fits the screen width, buttons are easy to tap, no horizontal scrolling | P2 | A broken layout makes the page awkward to use on a phone and is noticeable right away. |
| 15 | "Share" and link preview | The URL is encoded and keeps playlist parameters (`?playlist`, `&index`) when present; the preview (title, description, cover) matches the selected video, the description has no HTML tags | P3 | Not visible on the page itself, but broken links and wrong previews hurt traffic from social networks and search. |

Checks 13 and 15 grew out of real bugs I found in Task 1: a fully watched video resumes from the end, the Reddit share link loses parameters, and `<br>` tags end up in the meta description. The other expected results are based on typical requirements for a video platform; they should be verified against DeoVR's requirements if available.

**Not in the top 15** (checked in a second pass): like and Add to — they don't affect the ability to watch the video; Mute and keyboard shortcuts — they duplicate the main controls; fullscreen mode, the 404 page and unlisted videos — they affect fewer users and are checked separately; page title and VideoObject markup — they only affect search.
