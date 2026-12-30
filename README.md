# Wool BD — পশম

Offline bilingual (English / বাংলা) guide to sheep wool in Bangladesh — run #778 of the Muse Project Factory.

**Live:** https://fahad3235.github.io/wool-bd/
**Repo:** https://github.com/fahad3235/wool-bd

## Problem

Bangladesh knits wool sweaters for export, yet its own sheep produce coarse, carpet-grade fleece that mostly goes unshorn — and the headline numbers disagree. DLS puts the 2025-26 flock at 40.60 lakh; BBS counted 952,173 sheep in 2019. A trade article's "0.25 million tons of wool possible" does not survive arithmetic (3.9 million sheep × 1 kg ≈ 3,900 tons). Wool BD keeps every figure source-labelled and apart, instead of smoothing the disagreements away.

## Features

- **Guide** — 8 source-labelled fact cards: flock-count disagreement (DLS vs BBS), three native types (Coastal / Jamuna Basin / Barind), Garole micro-sheep, coarse-fleece parameters (53.02–67.82 µm, 150–400 g/yr), yield estimates kept apart with the trade-article arithmetic flagged, fleece composition, imported fine yarn, meat-first rearing.
- **Types & look-alikes** — 9 searchable/filterable/favouritable cards: 4 native, 1 cross, and 4 marked NOT Bangladeshi sheep wool (merino, cashmere, alpaca, acrylic).
- **Fleece planner** — flock size × 4 labelled yield levels (Garole low/high, coastal reported, trade-article claim) → greasy and clean kg/tonnes at your own assumed clean-yield %, plus +6/+12 month shearing dates. Labelled estimates, no prices.
- **Micron grader** — fibre diameter → general wool grade band, with the reported Garole range marked.
- **Shearing log** — localStorage entries (date, sheep shorn, greasy kg, note), future dates rejected, JSON export, strict JSON import, typed-DELETE erase.
- **Quiz** — 8 bilingual questions, persisted best score.
- EN/বাংলা toggle persisted, Bengali digits in Bangla mode, zero network calls, responsive at 390px.

## Stack

Vanilla HTML/CSS/JS. `js/core.js` holds data + pure logic and runs in both browser and Node; `js/app.js` is the UI. No dependencies, no build step.

## Prerequisites

Any modern browser. Node.js only for tests.

## Install / run

```sh
git clone https://github.com/fahad3235/wool-bd.git
cd wool-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Testing

```sh
node tests/run-tests.js   # 59 unit tests
node tests/smoke.mjs      # 36 headless-Chromium smoke checks (1280px + 390px)
```

Smoke tests need a Playwright Chromium headless shell in `~/.cache/ms-playwright`.

## Environment

No environment variables, no secrets, no API keys.

## Deployment

GitHub Pages from `main` branch, root folder. Any static host works — copy the files as-is.

## Limitations

- Facts are a snapshot checked 2026-12-29; flock and import figures move.
- Planner outputs are arithmetic on labelled yield levels plus your clean-yield assumption — not a forecast or a price.
- Micron bands are general reference grades, not a Bangladeshi standard.
- The shearing log lives in one browser's localStorage; export JSON to keep it.

## Status

PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md). Built 2026-12-29, factory run #778.
