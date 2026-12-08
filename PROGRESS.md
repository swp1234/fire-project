# DopaBrain current status

Updated: 2026-12-08 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-08 — GSC Indexing Hygiene, TokenLedger v10.1 & 220/220 6-Lang Parity
- **TokenLedger v10.1 (`swp1234/tokenledger` `8c5f540`, CF Pages `894b98d7`, Release `v10.1.0`)**: Converted all 160 public routes (`canonical`, `sitemap.xml`, `llms*.txt`, internal hrefs) to extensionless clean URLs matching CF Pages Pretty URLs (`308`), added real `404.html` (`noindex,follow` -> HTTP 404), localized 10 hubs (`48` models + 2-item FAQPage); verified live 200/308/404 & IndexNow `160/160` 200 OK.
- **DopaBrain GSC Indexing Hygiene (`portal` `6ddf082`, 7 apps `0292a76`..`99aa5ea`, Release `v2026.12-indexing-hygiene-and-220-6lang`)**: Removed stray `blog/{lang}`, marked `1,791` uncurated zero-organic blogs `noindex, follow` (preserving `355` curated/organic/hub pages at 200 OK), pruned `13` blog hubs + `blog-catalog-data.js` (`1,736->310`), removed `1,247` `hreflang->noindex` + repointed `31` `x-default`, replaced `281` `<a>->noindex` anchors, fixed 404 `dev.to/woodori1234max` & `disquiet.io/products/dopabrain` across 7 apps, and promoted 7 guards into `verify:blog-monetization` (`54/54` mut PASS).
- **Profitability & 220/220 6-Lang Wellness Labs (`portal/sw.js` `v28`, `root-domain` `b5de63a` `sw.js` `v15`)**: Added `direct_tools_bounce_guard` (3000ms) + `serpcraft.online`/`scriblihelp.com` blocks in `ad-loader.js`; audited 6 Tier-1 organic pages (0px overflow); fixed `dopamine-detox-protocol.js` `ReferenceError` (`verdict.key`), `burnout-stress-differential` `390px` overflow (`120px->0px`), `attachment-trigger-decoder` `de/fr`, `emotion-regulation-planner` `ja/fr` + `ACTIONS`, `decision-matrix` `language` (`CUSTOM_13_LABS` `74/74` mut PASS). Shipped MIT OSS #11 (`cf-pages-clean-url-audit`) & #12 (`vanilla-hreflang-audit`) + 2 Gists + `sameAs`.
- **Verification**: All 11 suites sequential PASS (`verify:blog-monetization` 54/54, `verify:portal-tools`, `verify:wellness-tools` 74/74, `verify:root` + `mutations`, `verify:indexing-inventory` 516/0 issues, `verify:adsense-contract`, `verify:portal-auto-ads-only` 9/9, `trust-audit`, `funnel-bridge`, `19/19` release harness), 9/9 GH Pages `built`, GSC `518`, IndexNow `200`. Review: **2026-12-15** (UX/bounce) / **2026-12-22..01-05** (GSC/RPM).

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense Status (2026-12-05)**: Policy violations 0 (`{}`), user-owned PIN hold acknowledged/in progress (do NOT re-warn). Matured 7d (`11-28..12-04`): **$0.45** (`1,132` PV, `649` impr, `8` clicks, `$0.40` RPM; FR `$7.70`, CH `$6.75`, CA `$5.94`, DE `$2.09`, KR `$1.61`, JP `$1.20`, CN `$0.27`).
- GA4 (`11-28..12-04`): Bing `50` sess (`79` PV, `74–81%` eng), ChatGPT `6` (`83%`), Naver `6`, Ecosia `6`, DEV.to `2` (`28` PV, `100%`), Google `1` (`4` PV); `test_start=21` → `test_complete=11` (`52.4%`).
- 고체류 핵심 진입면: Stress Check, HSP Test, Future Self, 2048 Coach, IQ Test, Color Blindness, White Noise, K-pop Position.

## Current operating rules

- **전략 전환 (2026-12-05 Dual Track)**: Google 사이트맵 `518`개 슬림 유지(블로그 대량 복제 금지) + 외부 백링크/DEV.to·Disquiet·GitHub·GeekNews 유입 집중.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
