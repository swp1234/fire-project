# DopaBrain current status

Updated: 2026-12-17 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-17 — Wave G16 (Figma 2026 Design System + 10 AI Editorial Artworks Across 5 Core Surfaces)
- **Wave G16 (`portal` `0da0c68`, `root-domain` `f7fbf6a`, `stress-check` `d55a805`, `hsp-test` `eff8028`, `puzzle-2048` `3a7401c`)**: Built Figma design system (`UkXTJOnHOPyQSb8dkUMYKQ`: Dark/Light tokens, 9 Text Styles, 3 Effect Styles, 7 components, 6 AI artworks) and added 4 matching Nano Banana illustrations, optimizing all **10** `960×540` progressive JPGs into `portal/img/art/*.jpg`. Replaced standalone emoji icons with 16:9 AI editorial artwork headers and unified Midnight Slate / Alabaster Light contrast (`Outfit` + `Syne`, WCAG AA+ `#cbd5e1` / `#334155`) across `portal` (logo, hero winners, 3 spotlight grids, dynamic `createFeaturedCard`/`createAppCard`, `wellness-lab-tool.css`, `blog-monetization.css`), `root-domain` (`64×64` emblem, 3 `.start-card`s, 6 `.fresh-card`s), `stress-check` (emerald slate + intro/result art), `hsp-test` (violet slate + intro art), and `puzzle-2048/coach.html` (preserving `suspended-invalid-traffic-2026-09-03`). Prior Wave G15 (`portal` `3b6036e`, `root` `bc1e660`).
- **Verification**: `verify:root` + `mutations` (`24` checks, `14/14`), `verify:hsp-reset-funnel` (`13/13`), `verify:2048-ad-policy` (`26/26`), `verify:adsense-contract` (`11/11`), `verify:blog-monetization` (`96/96`), `verify:wellness-tools` (`97/97` + Playwright), `skill:funnel-bridge` (`0`), `skill:trust-audit` (`4/4` clean), `skill:touch-audit` (`0px` overflow / `0` issues across all 5 surfaces), and Playwright `1440×900` & `390×844` visual review PASS.

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense (`2026-12-17 KST` OAuth refreshed, `ok: true`)**: `12-16` KST hit **`$0.28`** December record (`$4.34` Page RPM, `$3.66` Impr RPM, CPC `$0.14`, `2` clicks; Japan Desktop `20` impr `1` click `$0.23` = 82%, Desktop 93%; 7d `12-10..12-16` `$0.69`, 30d `$2.21`).
- **GSC (`2026-12-17`)**: `https://dopabrain.com/` `6` clicks / `21` impr (`CTR 28.6%`, `pos 1.4`). Sitemaps scaled cleanly to `629` URLs (`29` root + `300` portal + `300` blog, `0` issues).

## Current operating rules

- **Focused Sitemap Guard (`[180, 300]`)**: Keep `blog/sitemap.xml` at `300` vetted, GA4/search-validated guides with full E-E-A-T, FAQPage, Answer-First takeaways, and non-suspended active CTAs.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
