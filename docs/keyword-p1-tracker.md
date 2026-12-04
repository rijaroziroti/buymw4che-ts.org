# P1 keyword gaps — validation tracker (global English)

CoD4 PC primary intent (VAC + PunkBuster). “MW4 cheats” on-site means **Call of Duty 4 (2007)**, not Activision’s 2026 MW / RICOCHET titles.

Use after `buymw4cheats.org` is live in Google Search Console and Bing Webmaster.

## P1 terms (on-site targets)

| Keyword / phrase | Target URL | SEO updated | GSC impressions (week 4) | Notes |
|------------------|------------|-------------|--------------------------|-------|
| cod4x cheats | `/products/mw4-cheats/lite/` | yes | | CoD4x community servers |
| cod4 promod esp | `/blog/mw4-esp-explained/` | yes | | Competitive / promod angle |
| punkbuster cod4 cheats | `/status/` | yes | | Honest PB status, not “undetected forever” |
| vac cod4 | `/faq/` | yes | | Steam VAC scope |
| steam cod4 cheats | `/` | yes | | Brand + home FAQ |
| cod4 2d radar | `/products/mw4-cheats/lite/` | yes | | Lite tier |
| cod4 triggerbot settings | `/blog/script/` | yes | | Pro module |
| cod4 dma vs external | `/products/mw4-cheats/cloud-dma/` | yes | | Separate checkout |
| cheap cod4 cheats | `/products/mw4-cheats/` | yes | | Honest pricing copy |

## Directional demand (not volume data)

Validate volume in Semrush/Ahrefs (US + UK + CA, English). This repo does not store paid volume numbers.

## How to validate volume (manual)

1. Semrush or Ahrefs: export volume + KD for P1 table + `docs/keyword-matrix.csv`.
2. GSC: Performance → Queries — filter `/products/`, `/blog/`, `/status/`.
3. Low CTR + impressions → tweak title/description in `pageSeo*.ts` (≤60 / ≤150 chars).
4. `npm run seo:inventory` → `docs/seo-inventory.csv`.

## P2 (next pass)

- aimbot vs esp vs wallhack (`/faq/`)
- cod4 wallhack chams (comparison-only if not a shipped module)
- iw3 cheats / call of duty 4 modern warfare pc cheats

## P3 (avoid as primary)

- undetected forever / ban-proof guarantees
- eac bypass cod4 (wrong AC for classic CoD4)
- kd boost / guaranteed rank

## Machine-readable lists

- [`scripts/keyword-p1-gaps.json`](../scripts/keyword-p1-gaps.json)
- [`docs/keyword-matrix.csv`](keyword-matrix.csv) — `node scripts/export-keyword-matrix.mjs`