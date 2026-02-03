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

## License

MIT
