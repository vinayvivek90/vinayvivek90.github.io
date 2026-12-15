# Voice Gym Coach

A hands-free workout coach for the gym. It reads out each exercise and set, times your rest, and listens for you to say "done".

**Live app:** https://vinayvivek90.github.io

## Features
- Mon–Fri workout days built from an exercise library: add, remove, reorder, and set sets/reps/rest per day
- Library of 70+ exercises, each with a YouTube Shorts how-to video (plays inside the app)
- Users can add their own exercises (with their own video link)
- Backup export/import of days and own exercises
- Voice commands (optional): "done", "skip", "repeat", "move down" (do the next exercise first), "number 4" (switch exercise), "end workout"
- Watch / band controls: a notification with Done, Skip exercise, Skip rest and +30s buttons; the watch buzzes when rest is over. Optional "swipe away = Done" for bands without buttons
- Lowers other apps' music while the coach speaks, with a chime before each instruction
- Busy machine? "Move down" does the next exercise first and the current one right after it, or switch to any exercise (the skipped one moves to the end). ↑ ↓ reorder the rest during the workout
- Completion screen with a tick, and a ✓ on each day finished this week
- Works offline once loaded (voice recognition needs internet)

## Files
| File | Purpose |
|---|---|
| `index.html` | The whole app: layout, styles and logic |
| `library.json` | Built-in exercise library and video links (one exercise per line) |
| `admin.html` | Owner-only editor for `library.json` (not linked from the app) |
| `manifest.json` | App name, icons and colours used when installing / building the Android app |
| `sw.js` | Service worker: caches files so the app opens offline, and passes notification button taps to the app |
| `.well-known/assetlinks.json` | (added after the Android build) proves the app owns this site, hiding the browser bar |
| `.nojekyll` | Tells GitHub Pages to serve `.well-known` as-is |

## Updating
Edit, then:
```
git add . && git commit -m "Describe the change" && git push
```
GitHub Pages republishes in about a minute, and the installed app picks it up on next launch.

## Editing the exercise library (owner)
1. Open https://vinayvivek90.github.io/admin.html in Chrome on the laptop.
2. Click **Open library.json…** and pick `library.json` in this folder, so **Save** writes straight to it.
3. Edit names, groups, default sets/reps/rest, aliases and video links. **Missing video only** shows the gaps.
4. Save, then `git add library.json && git commit -m "Update exercise videos" && git push`.

Exercise **IDs** link users' saved days to exercises: never change one after it's published.
Video picks for the first version were chosen automatically (well-viewed Shorts whose title names the exercise, checked to allow embedding), so review them as you go.

## Android app
Built as a Trusted Web Activity with [PWABuilder](https://www.pwabuilder.com) from the live URL.
The signing key is **not** in this repo (see `.gitignore`); keep a backup of it.
