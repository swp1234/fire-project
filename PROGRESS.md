# DopaBrain current status

Updated: 2026-12-11 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-11 — P0–P3 Profitability Root-Cause Fix (Bot Shield, 1,857 Legacy Blogs, 200+ Funnel Leaks & App Bridges)
- **Bot Shield & Universal `ad-loader.js` (`portal` `e9a0ca1`..`3fb13e5` `sw v35`, `root-domain` `fa7e2bf` `sw v18`, 20+9 submodules)**: Deployed `4` Cloudflare WAF `managed_challenge` rules (`f83cd9f6...` preserving `cf.client.bot`/SEO), hardened `ad-loader.js` (`v2026-12-10` `isAutomatedBrowser` + `6s/2.5s` `isDirectAppBounceRisk`), migrated `67` active HTMLs + **all `1,857` `noindex` portal HTMLs (`0/4,797` raw `adsbygoogle.js`)**.
- **Funnel Monetization & Permanent Guards**: Plugged `58` `/brain-type/` + `4` `/pomodoro-timer/` + `3` FR/ZH + `28` (P2) + `111` (P3) curated blog body links (`0` remaining across `213` blogs), hardened `cross-promo.js`, and rewired `9` active apps (`attachment-style` `f8ce522` `clarity.*` untouched, `biorhythm` `8f07edc`, `detox-timer` `fda210a`, `stress-type` `9a24368`, `soul-age` `662db41`, `villain-origin` `0a4ee69`, `dday-counter` `a62fcdd`, `fortune-cookie` `03e994d`, `valentine` `e60f50a`) to active Auto Ads targets. Promoted `60/60` `verify:blog-monetization` + managed-loader `verify:stress-plan`; `43/43` + `27/27` + `14/14` + `20/20` sequential suites, live WAF/E2E, GSC `518`, IndexNow `15/15` (`200`) PASS. Review: **2026-12-18** / **2026-12-25..01-08**. Prior `12-09`: Wave 7–8.

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense Status (2026-12-05)**: Policy violations 0 (`{}`), user-owned PIN hold acknowledged/in progress (do NOT re-warn). Matured 7d (`11-28..12-04`): **$0.45** (`1,132` PV, `649` impr, `8` clicks, `$0.40` RPM; FR `$7.70`, CH `$6.75`, CA `$5.94`, DE `$2.09`, KR `$1.61`, JP `$1.20`, CN `$0.27`).
- GA4 (`11-28..12-04`): Bing `50` sess (`79` PV, `74–81%` eng), ChatGPT `6` (`83%`), Naver `6`, Ecosia `6`, DEV.to `2` (`28` PV, `100%`), Google `1` (`4` PV); `test_start=21` → `test_complete=11` (`52.4%`).
- 고체류 핵심 진입면: Stress Check, HSP Test, Future Self, 2048 Coach, IQ Test, Color Blindness, White Noise, K-pop Position.

## Current operating rules

- **전략 전환 (2026-12-05 Dual Track)**: Google 사이트맵 `518`개 슬림 유지(블로그 대량 복제 금지) + 외부 백링크/DEV.to·Disquiet·GitHub·GeekNews 유입 집중.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
