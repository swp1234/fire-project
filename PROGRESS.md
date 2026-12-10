# DopaBrain current status

Updated: 2026-12-11 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-11 — P0–P2 Profitability Root-Cause Fix (Bot Shield, 1,857 Legacy Blogs, 90+ Suspended CTA Leaks & cross-promo.js)
- **Bot Shield & Universal `ad-loader.js` (`portal` `e9a0ca1`→`9dc2a08`→`8084ce9` `sw v34`, `root-domain` `fa7e2bf` `sw v18`, 20 submodules)**: Deployed `4` Cloudflare WAF `managed_challenge` rules (`f83cd9f6...` preserving `cf.client.bot`/SEO files), hardened `ad-loader.js` (`v2026-12-10` `isAutomatedBrowser` + `6s/2.5s` `isDirectAppBounceRisk`), migrated `67` active pages across `20` submodules (`clarity.*` untouched) + **all `1,857` remaining `noindex` portal HTMLs (`4,797` total = `0` raw `adsbygoogle.js`)**.
- **Funnel Monetization & Permanent Guards**: Plugged `58` `/brain-type/` + `4` `/pomodoro-timer/` CTA leaks + `3` FR/ZH earner body leaks (P1) and hardened `cross-promo.js` (`SUSPENDED_IDS` +25 ad-suspended slugs, `detox-timer`/`stress-type` bridges) + `28` unpinned blog body links across `20` guides to active Auto Ads tools (P2). Promoted `59/59` `verify:blog-monetization` guards (`raw-adsense-app-leak`, `raw-adsense-portal-noindex-leak`, `ad-loader-bot-guard-removed`, `cross-promo-ad-suspended-leak`, 26 `AD_SUSPENDED_CTA_SLUGS`); `43/43` (P0) + `27/27` (P1) + `14/14` (P2) sequential suites, live WAF (`403` `HeadlessChrome`) & Playwright E2E PASS. Review: **2026-12-18** / **2026-12-25..01-08**. Prior `12-09`: Wave 7–8.

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense Status (2026-12-05)**: Policy violations 0 (`{}`), user-owned PIN hold acknowledged/in progress (do NOT re-warn). Matured 7d (`11-28..12-04`): **$0.45** (`1,132` PV, `649` impr, `8` clicks, `$0.40` RPM; FR `$7.70`, CH `$6.75`, CA `$5.94`, DE `$2.09`, KR `$1.61`, JP `$1.20`, CN `$0.27`).
- GA4 (`11-28..12-04`): Bing `50` sess (`79` PV, `74–81%` eng), ChatGPT `6` (`83%`), Naver `6`, Ecosia `6`, DEV.to `2` (`28` PV, `100%`), Google `1` (`4` PV); `test_start=21` → `test_complete=11` (`52.4%`).
- 고체류 핵심 진입면: Stress Check, HSP Test, Future Self, 2048 Coach, IQ Test, Color Blindness, White Noise, K-pop Position.

## Current operating rules

- **전략 전환 (2026-12-05 Dual Track)**: Google 사이트맵 `518`개 슬림 유지(블로그 대량 복제 금지) + 외부 백링크/DEV.to·Disquiet·GitHub·GeekNews 유입 집중.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
