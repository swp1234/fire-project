# DopaBrain current status

Updated: 2026-12-17 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-17 — Wave G14 (17 Flagship Calculators Full 8-Lang UX + 5 GA4 JA Guides → 300/300 Blogs)
- **Wave G14 (`portal` `6ef00ed` `sw v72`)**: Using live AdSense (`2026-12-16` `$0.28` record, `$0.23` Japan Desktop `#1` RPM `$8.25`, Desktop 93% of revenue) + GA4 28d findings, upgraded all **17** Wave G interactive calculators to 100% 8-lang UI parity (`37–44` keys x `en/ko/ja/zh/es/pt/de/fr`, zero English chrome fallbacks) + runtime `?lang=` propagation across `.bridge-card` & `.revenue-sticky-cta`. Promoted **5** GA4-validated Japanese guides (`spirit-animal-personality-guide`, `zodiac-compatibility-guide`, `stress-response-guide`, `brain-battery-sensory-overload-recharge-guide`, `dating-app-burnout-swipe-fatigue-7-day-reset-guide`) into `blog/sitemap.xml` (`295→300` exact ceiling), remapped legacy `/brain-type/`, `/mbti-love/`, `/daily-tarot/` & `noindex` anchors to active apps/guides, added `.bm-key-takeaways`/`.indexing-quick-rail`/`icon-512.png`/RSS/`skip-link`, and synced `focused-guides-index.json` (`300`), `feed.xml` + `ja/feed.xml`, & `blog/ja/index.html`. Promoted `WAVE_G_17_SLUGS` + 2 mutations into `verify:wellness-tools` (`94→96/96`).
- **Verification**: `verify:blog-monetization` **`94/94`** (`300` blogs, `300` curated, `283` sticky, `300` quick-checks), `verify:wellness-tools` **`96/96`** + Playwright PASS, `verify:indexing-inventory` **`629`/`626`/`0` issues**, `skill:funnel-bridge` **`0` leaks**, `verify:adsense-contract` `11/11`, `verify:i18n-contracts` `14/14`, custom JA/FR 390x844 & 1280x800 Playwright PASS. Review: **2026-12-24** / **2026-12-31..01-14**.

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense (`2026-12-17 KST` OAuth refreshed, `ok: true`)**: `12-16` KST hit **`$0.28`** December record (`$4.34` Page RPM, `$3.66` Impr RPM, CPC `$0.14`, `2` clicks; Japan Desktop `20` impr `1` click `$0.23` = 82%, Desktop 93%; 7d `12-10..12-16` `$0.69`, 30d `$2.21`).
- **GSC (`2026-12-17`)**: `https://dopabrain.com/` `6` clicks / `21` impr (`CTR 28.6%`, `pos 1.4`). Sitemaps scaled cleanly to `629` URLs (`29` root + `300` portal + `300` blog, `0` issues).

## Current operating rules

- **Focused Sitemap Guard (`[180, 300]`)**: Keep `blog/sitemap.xml` at `295` vetted, GA4/search-validated guides with full E-E-A-T, FAQPage, Answer-First takeaways, and non-suspended active CTAs.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
