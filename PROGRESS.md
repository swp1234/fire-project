# DopaBrain current status

Updated: 2026-12-18 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-18 — Wave G18 (Native Option D Layout Rebuild: Portal Main + HSP Test)
- **Wave G18 (`portal` `f0c3a77`, `hsp-test` `709730a`)**: Rebuilt `/portal/` (`portal-d.css`, `index.html`, `app.js`, `sw.js` `v75`) and `/hsp-test/` (`hsp-d.css`, `index.html`, `sw.js` `v13`) from the ground up to match root Option D ("마음 산책") layout grammar: shared single-row header, airy 2-col hero + search/character stage, 3 pastel start cards, clean light catalog cards without dark raster banners/fake user counts, focused HSP test card, and signature mint 5-min reset result CTA. Prior Wave G17 (`root` `0a3e08d`, `portal` `a20dcee`, 8 submodules + 11 `.agents/skills/`).
- **Verification**: Playwright `1440×900` & `390×844` Before/After visual QA (`0px` overflow, `0` errors across browse/filter/empty/reset/EN & HSP intro/stimulus/result), `verify:hsp-reset-funnel` (`13/13`), `verify:adsense-contract` (`11/11`), `verify:blog-monetization` (`96/96`), `verify-wellness-tools-suite.js` PASS, `skill:funnel-bridge` (`4,916` files clean), `verify:docs` (`12/12`).

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense (`2026-12-17 KST` OAuth refreshed, `ok: true`)**: `12-16` KST hit **`$0.28`** December record (`$4.34` Page RPM, `$3.66` Impr RPM, CPC `$0.14`, `2` clicks; Japan Desktop `20` impr `1` click `$0.23` = 82%, Desktop 93%; 7d `12-10..12-16` `$0.69`, 30d `$2.21`).
- **GSC (`2026-12-17`)**: `https://dopabrain.com/` `6` clicks / `21` impr (`CTR 28.6%`, `pos 1.4`). Sitemaps scaled cleanly to `629` URLs (`29` root + `300` portal + `300` blog, `0` issues).

## Current operating rules

- **Focused Sitemap Guard (`[180, 300]`)**: Keep `blog/sitemap.xml` at `300` vetted, GA4/search-validated guides with full E-E-A-T, FAQPage, Answer-First takeaways, and non-suspended active CTAs.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
