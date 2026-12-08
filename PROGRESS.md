# DopaBrain current status

Updated: 2026-12-08 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-08 — Wave 6 Global 8-Lang, 220/220 Story Cards & GSC Hygiene
- **TokenLedger v10.1 (`swp1234/tokenledger` `8c5f540`, CF Pages `894b98d7`, `v10.1.0`)**: Converted all 160 routes (`canonical`, `sitemap.xml`, `llms*.txt`, hrefs) to extensionless clean URLs (`308`), added `404.html` (`noindex,follow`), localized 10 hubs; live `200/308/404` + IndexNow `160/160`.
- **GSC Hygiene & 6-Lang Parity (`portal` `6ddf082`, 7 apps)**: Removed `blog/{lang}`, marked `1,791` uncurated blogs `noindex, follow`, pruned `13` hubs + `blog-catalog-data.js` (`1,736→310`), fixed `1,247` `hreflang->noindex` + `31` `x-default` + `281` `<a>->noindex` + `7` `sameAs`, added `direct_tools_bounce_guard` + `serpcraft`/`scriblihelp` blocks in `ad-loader.js`, fixed all `13` custom labs (`220/220` 6-lang).
- **Wave 6 Profitability & Global 8-Lang (`portal` `e58729b` `sw v29`, `root-domain` `835e73f` `sw v16`, Release `v2026.12-wave6-220-storycards-es-pt`)**: Completed `220/220` Story Cards (`emotion-regulation-planner`), `47/47` AdSense preconnect (`seollal-greetings`), flagship conversion/Story Card/Wellness bridges (`iq-test` `292b668`, `attachment-style` `295118e`, `animal-personality` `b0817f1`), refreshed `11` expiring curated blogs (`dateModified` `2026-12-08`) + sitemaps + all 7 RSS feeds, upgraded Top 24 Wellness Labs (4 custom + 20 standard) to native 8-lang (`+es/+pt`, `locKey` expanded) verified `48/48` Playwright `390x844`, and shipped MIT OSS #11/#12 GH Pages live demos (`12/12`) + `swp1234` profile README.
- **Verification**: All 12 suites sequential PASS (`verify:blog-monetization` 54/54, `verify:portal-tools`, `verify:wellness-tools` 76/76, `verify-emotion-regulation-planner`, `verify:root` + `mutations` 14/14, `verify:indexing-inventory` 516/0 issues, `verify:adsense-contract` 11/11, `verify:portal-auto-ads-only` 9/9, `trust-audit`, `funnel-bridge`, `19/19` harness), live `200 OK`, GSC `518`, IndexNow `200`. Review: **2026-12-15** / **2026-12-22..01-05**.

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense Status (2026-12-05)**: Policy violations 0 (`{}`), user-owned PIN hold acknowledged/in progress (do NOT re-warn). Matured 7d (`11-28..12-04`): **$0.45** (`1,132` PV, `649` impr, `8` clicks, `$0.40` RPM; FR `$7.70`, CH `$6.75`, CA `$5.94`, DE `$2.09`, KR `$1.61`, JP `$1.20`, CN `$0.27`).
- GA4 (`11-28..12-04`): Bing `50` sess (`79` PV, `74–81%` eng), ChatGPT `6` (`83%`), Naver `6`, Ecosia `6`, DEV.to `2` (`28` PV, `100%`), Google `1` (`4` PV); `test_start=21` → `test_complete=11` (`52.4%`).
- 고체류 핵심 진입면: Stress Check, HSP Test, Future Self, 2048 Coach, IQ Test, Color Blindness, White Noise, K-pop Position.

## Current operating rules

- **전략 전환 (2026-12-05 Dual Track)**: Google 사이트맵 `518`개 슬림 유지(블로그 대량 복제 금지) + 외부 백링크/DEV.to·Disquiet·GitHub·GeekNews 유입 집중.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
