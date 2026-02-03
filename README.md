# Shlyokavitsa to Bulgarian Cyrillic Translator

A static web app that converts Bulgarian Shlyokavitsa (Latin letters + numbers) to proper Cyrillic script.

## What is Shlyokavitsa?

Shlyokavitsa (Шльокавица) is an informal transliteration system used by Bulgarians to write in Latin characters when Cyrillic keyboards are unavailable. It uses:
- Standard Latin letters mapped to their Cyrillic equivalents
- Numbers that resemble or relate to Cyrillic letters (e.g., 4 → ч, 6 → ш)
- Multi-character combinations for sounds without direct Latin equivalents

## Features

- **Real-time translation** - converts as you type
- **Case preservation** - maintains uppercase/lowercase
- **Copy to clipboard** - one-click copying of translated text
- **Mobile responsive** - works on all device sizes
- **Quick reference** - built-in mapping tables

## Transliteration Rules

### Numbers
| Input | Output | Reason |
|-------|--------|--------|
| 4 | ч | "четири" (four) starts with ч |
| 6 | ш | "шест" (six) starts with ш |

### Multi-character Sequences
| Input | Output |
|-------|--------|
| sht | щ |
| zh | ж |
| ch | ч |
| sh | ш |
| ts | ц |
| yu | ю |
| ya | я |

### Single Letters
Standard mapping: a→а, b→б, v→в, g→г, d→д, e→е, z→з, i→и, k→к, l→л, m→м, n→н, o→о, p→п, r→р, s→с, t→т, u→у, f→ф, h→х, c→ц, j→й, y→ъ

## Examples

| Input | Output |
|-------|--------|
| zdravei | здравей |
| 4ao | чао |
| 6est | шест |
| Zdravei | Здравей |
| blagodarya | благодаря |

## Usage

### Local Development
Simply open `index.html` in a web browser.

### GitHub Pages Deployment
1. Push to GitHub repository
2. Go to Settings → Pages
3. Select source: main branch, root folder
4. Site will be available at `https://<username>.github.io/shtr`

## File Structure

```
shtr/
├── index.html          # Main HTML with input/output UI
├── css/
│   └── style.css       # Responsive styling (Bulgarian flag colors)
├── js/
│   ├── mappings.js     # Transliteration mapping tables
│   └── translator.js   # Translation algorithm + UI handling
└── README.md           # This file
```

## License

MIT License - feel free to use and modify.
