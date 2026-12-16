# DopaBrain current status

Updated: 2026-12-17 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-17 — Wave G15 (Universal 12-Lang Tool Bridge Localizer + 9 Root HTTP 200 E-E-A-T Aliases + Top-22 Viral Bar)
- **Wave G15 (`portal` `3b6036e` `sw v73`, `root` `bc1e660` `sw v34`)**: Added `BRIDGE_APP_CARDS` + `localizeToolBridgeCards(data, loc)` in `portal/js/blog-monetization.js` to localize all **746** `.bridge-card` CTAs across **241** interactive tools at runtime, propagate `?lang=`, round-trip `EN ↔ loc`, and emit `tool_bridge_card_click` telemetry. Fixed `viral-challenge-bar.js` `?lang=`-first precedence & `<html lang>` live mutation observer (`#result` dock support) and mounted it across the top **22** Wellness Labs. Added **9** static `HTTP 200` `noindex, follow` E-E-A-T/funnel alias pages in `root-domain/` (`contact`, `contact-us`, `about-us`, `help`, `impressum`, `imprint`, `legal`, `attachment-style-test`, `stress-level-check`) eliminating recurring GA4 404s. Refreshed `dateModified` + `blog/sitemap.xml` `<lastmod>` (`2026-09-26..27 → 2026-12-17`) on **8** unpinned expiring blogs. Promoted guards (`verify:blog-monetization` `94→96/96`, `verify:wellness-tools` `96→97/97`). Prior Wave G14 (`6ef00ed`): 17 Wave G calculators 8-lang parity + 5 JA guides (`295→300` cap).
- **Verification**: `verify:blog-monetization` **`96/96`**, `verify:wellness-tools` **`97/97`** + Playwright PASS, `verify:root` + `mutations` **`14/14`**, `verify:indexing-inventory` **`629`/`626`/`0`**, `skill:funnel-bridge` **`0`**, `verify:adsense-contract` `11/11`, `verify:i18n-contracts` `14/14`, `verify-brain-game-workout` PASS, JA/FR `390x844` & `1280x800` smoke PASS, live `13/13` HTTP `200`, GSC `629` (`ok: true`), IndexNow `12` HTTP `200`. Gates: **2026-12-24** / **2026-12-31..01-14**.

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense (`2026-12-17 KST` OAuth refreshed, `ok: true`)**: `12-16` KST hit **`$0.28`** December record (`$4.34` Page RPM, `$3.66` Impr RPM, CPC `$0.14`, `2` clicks; Japan Desktop `20` impr `1` click `$0.23` = 82%, Desktop 93%; 7d `12-10..12-16` `$0.69`, 30d `$2.21`).
- **GSC (`2026-12-17`)**: `https://dopabrain.com/` `6` clicks / `21` impr (`CTR 28.6%`, `pos 1.4`). Sitemaps scaled cleanly to `629` URLs (`29` root + `300` portal + `300` blog, `0` issues).

## Current operating rules

- **Focused Sitemap Guard (`[180, 300]`)**: Keep `blog/sitemap.xml` at `300` vetted, GA4/search-validated guides with full E-E-A-T, FAQPage, Answer-First takeaways, and non-suspended active CTAs.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
