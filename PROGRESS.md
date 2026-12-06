# DopaBrain current status

Updated: 2026-12-06 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-06 Core 18 GEO, 24x 6-Lang Labs, 0-Warn Portal Touch & MIT OSS #7–#8
- **Core App GEO (`18` submodules pushed)**: Added RSS discovery (`portal/blog/feed.xml`) & `Organization.sameAs` (`github.com/swp1234`, `dev.to/woodori1234max`, `disquiet.io/products/dopabrain`) across all 18 core apps (`attachment-style/clarity.*` untouched); promoted 25-app `coreGeoApps` guard & `core-apps-rss-sameas-missing` mutation (`verify:blog-monetization` `46/46`, `verify:i18n-contracts`, `verify:animal-personality`, `verify:{en,fr}-attachment-reflection` PASS).
- **Portal 24x 6-Lang Labs & 0-Warn Touch (`portal` `0e913ed`, Pages `built`)**: Upgraded 24 EN/KO-only Wellness Labs (`#65..#98`) to native 6-language interactive UX (`96/96` Playwright `390x844` `fr/de/ja/zh` pass), fixed sole `[WARN]` (`.need-card` `min-height: 64px` in `wellness-lab-tool.css` -> `0` warnings across all 220 tools), added `tools/index.html` RSS, bumped `sw.js` `v24`, promoted guards (`verify:wellness-tools` `68/68` mut).
- **MIT OSS #7–#8, Gists & Root (`root-domain` `a9099de`, Pages `built`)**: Published MIT **`swp1234/vanilla-reading-toc`** (`4/4` tests) & **`swp1234/vanilla-local-bookmarks`** (`4/4` tests), 2 public Gists (`82c7f720`, `5c086c04`), updated `swp1234/swp1234` profile README, `root-domain` `sameAs`/`llms*.txt`/`sw.js` `v11`.
- **Verification**: `verify:blog-monetization` `46/46`, `verify:wellness-tools` `68/68` + Playwright, `verify:portal-tools` `0 [WARN]`, `verify:root` `24/24`+`14/14`, `19/19` release harness, `trust-audit`, `funnel-bridge`, `518` sitemap rows `0` issues. Review: **2026-12-13** (UX/funnel) / **2026-12-20..01-03** (SEO).

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense Status (2026-12-05)**: Policy violations 0 (`{}`), user-owned PIN hold acknowledged/in progress (do NOT re-warn). Matured 7d (`11-28..12-04`): **$0.45** (`1,132` PV, `649` impr, `8` clicks, `$0.40` RPM; FR `$7.70`, CH `$6.75`, CA `$5.94`, DE `$2.09`, KR `$1.61`, JP `$1.20`, CN `$0.27`).
- GA4 (`11-28..12-04`): Bing `50` sess (`79` PV, `74–81%` eng), ChatGPT `6` (`83%`), Naver `6`, Ecosia `6`, DEV.to `2` (`28` PV, `100%`), Google `1` (`4` PV); `test_start=21` → `test_complete=11` (`52.4%`).
- 고체류 핵심 진입면: Stress Check, HSP Test, Future Self, 2048 Coach, IQ Test, Color Blindness, White Noise, K-pop Position.

## Current operating rules

- **전략 전환 (2026-12-05 Dual Track)**: Google 사이트맵 `518`개 슬림 유지(블로그 대량 복제 금지) + 외부 백링크/DEV.to·Disquiet·GitHub·GeekNews 유입 집중.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
