# Шльокавица → Кирилица

[![GitHub Pages](https://img.shields.io/badge/demo-live-brightgreen)](https://gennadiyfurduy.github.io/shtr)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A simple web tool that converts Bulgarian **Shlyokavitsa** (Latin + numbers) to Cyrillic — instantly, in your browser.

> **[Try it live →](https://gennadiyfurduy.github.io/shtr)**

---

## What is Shlyokavitsa?

**Shlyokavitsa** (Шльокавица) is how Bulgarians write when they don't have a Cyrillic keyboard. It mixes Latin letters with numbers:

```
zdravei  →  здравей
4ao      →  чао
6est     →  шест
```

The numbers `4` and `6` represent **ч** and **ш** because "четири" (4) and "шест" (6) start with those letters.

---

## Features

- **Real-time** — translates as you type
- **Smart** — handles multi-character sequences (`sh`→ш, `zh`→ж, `sht`→щ)
- **Case-aware** — `Zdravei` → `Здравей`
- **Mobile-friendly** — responsive design
- **No server** — runs entirely in your browser

---

## Mappings

| Numbers | Multi-char | Special |
|---------|------------|---------|
| `4` → ч | `sht` → щ | `j` → й |
| `6` → ш | `zh` → ж  | `y` → ъ |
|         | `ch` → ч  | `c` → ц |
|         | `sh` → ш  | `h` → х |
|         | `ts` → ц  |         |
|         | `yu` → ю  |         |
|         | `ya` → я  |         |

All other Latin letters map to their standard Cyrillic equivalents (a→а, b→б, v→в, etc.)

---

## Run Locally

Just open `index.html` in any browser. No build step, no dependencies.

---

## Microsoft Teams App (Personal Tab)

This repo includes a Microsoft Teams personal tab version of the translator.

**Files:**
- `teams/manifest.json`
- `teams/color.png` (192x192)
- `teams/outline.png` (32x32)
- `teams-tab/index.html` (tab UI)

**How to sideload:**
1. Host the `teams-tab/` folder on HTTPS (local dev can use https://localhost:3000).
2. Update `teams/manifest.json`:
   - `contentUrl` + `websiteUrl` to your hosted URL
   - `validDomains` to include your host
3. Zip the `teams/` folder contents (manifest + icons).
4. In Teams, go to Apps → Manage your apps → Upload a custom app.

Notes:
- Teams requires HTTPS and the domain must be listed in `validDomains`.
- The tab UI uses the same translation logic as the main app.

---

## Microsoft Teams Message Action (Private View)

This repo also includes a Teams message action that shows a private translation
in a task module (only visible to the user who invoked it).

**Bot server:**
- `server/index.js` (Express + Bot Framework adapter)
- `server/bot.js` (Teams message action handler)
- `server/translator.js` (same transliteration logic)

**Manifest settings:**
- `teams/manifest.json` includes the bot + message action configuration.
- Update the bot ID to your Bot Framework registration ID.

**Local run (summary):**
1. Install dependencies in `server/`:
   - `npm install`
2. Run the bot locally:
   - `npm start`
3. Expose the bot over HTTPS:
   - Teams requires HTTPS for `https://localhost:3978/api/messages`
   - Use your preferred local HTTPS solution (e.g., dev cert + reverse proxy).
4. Update `teams/manifest.json`:
   - `bots[].botId` and `composeExtensions[].botId` must match your bot app ID.
5. Sideload the updated Teams app package from `teams/`.

---

## License

MIT
