# DopaBrain current status

Updated: 2026-12-10 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-10 — P0 Profitability Root-Cause Fix (Bot Shield & Universal ad-loader.js)
- **Root-Cause P0 (`portal` `e9a0ca1` `sw v32`, `root-domain` `fa7e2bf` `sw v18`, 20 submodules `d4316ef`..`afa74c5`)**: 28d GA4/AdSense audit (`11-12..12-09`) showed `127.0.0.1` (`1,377` PV, `24.0%` AdSense PV) + `92.6%` Direct bot/0s bounce traffic hitting 67 active top-level apps, hubs (`games`/`tests`/`mbti/*`), tools, and blogs still loading raw `adsbygoogle.js`, diluting coverage to `19.92%` (`$0.31` RPM). Hardened `projects/portal/js/ad-loader.js` (`v2026-12-10-universal-bot-and-direct-bounce-guard`) with `isAutomatedBrowser()` (`navigator.webdriver` / headless UAs) and universal `isDirectAppBounceRisk()` (`6s` desktop / `2.5s` mobile bounce guard releasing on first interaction), migrated all `67` active pages across `20` submodules (`clarity.*` untouched), and deployed `4` Cloudflare WAF `managed_challenge` rules (`f83cd9f6...` preserving `cf.client.bot`, `/robots.txt`, `/ads.txt`, sitemaps, feeds, IndexNow, `llms*.txt`).
- **Verification & Guards**: Promoted `isAutomatedBrowser`/`isDirectAppBounceRisk`/0-raw-AdSense app guard into `verify-blog-monetization.js` (`57/57`) and updated `33` active `scripts/verify-*.js` verifiers (+ `verify-kpop-role-roster.js` `52/52` RSS alternate filter); `43/43` sequential verifiers (`verify:root`, `verify:indexing-inventory`, `verify:i18n-contracts`, `verify:portal-tools`, `verify:wellness-tools` `78/78`, `verify:mbti`, `19/19` `harness:release`) PASS; Cloudflare cache purged + live WAF (`403` `HeadlessChrome`) & 7-page Playwright E2E (`200`, `0px`, `automated_browser_guard`, `0` ad req) PASS. Review: **2026-12-17** / **2026-12-24..01-07**. Prior `12-09`: Wave 7–8 (`hsp-test`, `stress-type`, `biorhythm`, 63 blog fixes, 20 blogs, 40 ES/PT labs).

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense Status (2026-12-05)**: Policy violations 0 (`{}`), user-owned PIN hold acknowledged/in progress (do NOT re-warn). Matured 7d (`11-28..12-04`): **$0.45** (`1,132` PV, `649` impr, `8` clicks, `$0.40` RPM; FR `$7.70`, CH `$6.75`, CA `$5.94`, DE `$2.09`, KR `$1.61`, JP `$1.20`, CN `$0.27`).
- GA4 (`11-28..12-04`): Bing `50` sess (`79` PV, `74–81%` eng), ChatGPT `6` (`83%`), Naver `6`, Ecosia `6`, DEV.to `2` (`28` PV, `100%`), Google `1` (`4` PV); `test_start=21` → `test_complete=11` (`52.4%`).
- 고체류 핵심 진입면: Stress Check, HSP Test, Future Self, 2048 Coach, IQ Test, Color Blindness, White Noise, K-pop Position.

## Current operating rules

- **전략 전환 (2026-12-05 Dual Track)**: Google 사이트맵 `518`개 슬림 유지(블로그 대량 복제 금지) + 외부 백링크/DEV.to·Disquiet·GitHub·GeekNews 유입 집중.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
