# DopaBrain current status

Updated: 2026-12-19 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-19 — Wave G20 (Native Option D Layout Rebuild: 300+ Blogs & 225+ Wellness Labs)
- **Wave G20 (`portal` `f23d1db`)**: Rebuilt 300+ (1,225+ localized) blog guides, 12-language blog hubs, 225+ interactive Wellness Labs, and the Wellness Lab hub (`/portal/tools/wellness-lab.html`) into native Option D ("마음 산책") architecture via `blog-monetization.css/js`, `wellness-lab-tool.css`, `theme-d.css`, and `sw.js` (`v76`): centered `820px` reading column (fixing legacy inline `max-width: 100%` blowup), shared DopaBrain single-row headers, `h1`-first Key Takeaways hierarchy, lavender hero & mint verdict stages, pastel 4-card instant triage, and lavender `.db-vc-dock`. Prior Waves G18–G19 (`portal` `f0c3a77`, `hsp-test` `709730a`, `detox-timer` `f3ab35d`, `love-language` `2a0bd7e`, `stress-check` `c26c7c7`).
- **Verification**: Playwright `1440×900` & `390×844` visual QA across 14 views (`0px` overflow, `0` errors), `verify:adsense-contract` (`11/11`), `verify:blog-monetization` (`96/96`), `verify-wellness-tools-suite` (PASS, 225 labs), `skill:funnel-bridge` (`4,916` files clean), `verify:hsp-reset-funnel` (`13/13`), `verify:docs`.

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense (`2026-12-17 KST` OAuth refreshed, `ok: true`)**: `12-16` KST hit **`$0.28`** December record (`$4.34` Page RPM, `$3.66` Impr RPM, CPC `$0.14`, `2` clicks; Japan Desktop `20` impr `1` click `$0.23` = 82%, Desktop 93%; 7d `12-10..12-16` `$0.69`, 30d `$2.21`).
- **GSC (`2026-12-17`)**: `https://dopabrain.com/` `6` clicks / `21` impr (`CTR 28.6%`, `pos 1.4`). Sitemaps scaled cleanly to `629` URLs (`29` root + `300` portal + `300` blog, `0` issues).

## Current operating rules

- **Focused Sitemap Guard (`[180, 300]`)**: Keep `blog/sitemap.xml` at `300` vetted, GA4/search-validated guides with full E-E-A-T, FAQPage, Answer-First takeaways, and non-suspended active CTAs.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
