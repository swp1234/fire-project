# DopaBrain current status

Updated: 2026-12-18 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-18 — Wave G17 (Option D Mindful Walk Sitewide Redesign + 11 Design Skills)
- **Wave G17 (`root-domain` `0a3e08d`, `portal` `a20dcee`, `stress-check` `d7bebea`, `hsp-test` `0404ccc`, `detox-timer` `2d0c800`, `love-language` `b4bb8b3`, `puzzle-2048` `d091d52`, `blood-type` `30e8d3e`)**: Shipped Option D (`#FBFAF5` cream / `#FFFFFF` cards / `#242039` ink / `#6242AD` purple CTA, `sw.js` `v35`/`v74`) sitewide across root homepage + `404.html`, `portal/css/theme-d.css` + `ad-loader.js` `initOptionDTheme()` (Portal, 225+ Labs, 300+ Blogs, 47 active standalone apps), Flagship 4, and `puzzle-2048`/`coach.html`/`blood-type` (ads omitted), plus installed 11 `.agents/skills/` (`dopabrain-ui` + 10 companion UX skills). Prior Wave G16 (`portal` `0da0c68`, `root` `f7fbf6a`).
- **Verification**: Playwright sitewide audit (`54/54` at `390×844` & `1440×900`, `0px` overflow), `verify:root` (`24` checks) + `mutations` (`13/13`), `verify:hsp-reset-funnel` (`13/13`), `verify:2048-ad-policy` (`26/26`), `verify:adsense-contract` (`11/11`), `verify:blog-monetization` (`96/96`), `skill:funnel-bridge` (`4,916` files clean), `verify:docs` (`12/12`).

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense (`2026-12-17 KST` OAuth refreshed, `ok: true`)**: `12-16` KST hit **`$0.28`** December record (`$4.34` Page RPM, `$3.66` Impr RPM, CPC `$0.14`, `2` clicks; Japan Desktop `20` impr `1` click `$0.23` = 82%, Desktop 93%; 7d `12-10..12-16` `$0.69`, 30d `$2.21`).
- **GSC (`2026-12-17`)**: `https://dopabrain.com/` `6` clicks / `21` impr (`CTR 28.6%`, `pos 1.4`). Sitemaps scaled cleanly to `629` URLs (`29` root + `300` portal + `300` blog, `0` issues).

## Current operating rules

- **Focused Sitemap Guard (`[180, 300]`)**: Keep `blog/sitemap.xml` at `300` vetted, GA4/search-validated guides with full E-E-A-T, FAQPage, Answer-First takeaways, and non-suspended active CTAs.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
