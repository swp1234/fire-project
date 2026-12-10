# DopaBrain current status

Updated: 2026-12-11 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-11 — P0–P6 Profitability Fix (Bot Shield, 1,857 Legacy Blogs, 265+ Leaks, `app-data`/`personalize` Rebalance & Wave 9 ES/PT)
- **Bot Shield & Universal `ad-loader.js` (`portal` `e9a0ca1`..`65d95a2` `sw v38`, `root-domain` `fa7e2bf`..`d1aa27a` `sw v19`, 20+9 submodules)**: Deployed `4` Cloudflare WAF `managed_challenge` rules (`f83cd9f6...` preserving `cf.client.bot`/SEO), hardened `ad-loader.js` (`v2026-12-10`), and migrated `67` active HTMLs + **all `1,857` `noindex` portal HTMLs (`0/4,797` raw `adsbygoogle.js`)**.
- **Funnel, Popular/Personalize Rebalance & Wave 9 Global (`84` 8-Lang Labs)**: Plugged `204` blog CTA/body leaks, `61` tool HTML+`2` JS leaks, `cross-promo.js`, `9` active apps; rebalanced `app-data.js` (`17` suspended `isPopular:false`; `3` flagships `true`) & `personalize.js` (`6` boost hooks->Auto Ads); upgraded `+20` Wave 9 Wellness Labs to native ES/PT (`84` total 8-lang, `40/40` `390x844` + `8/8` live `0px`); synced OSS #13 (`vanilla-ad-bounce-guard` `v1.0.0`) into `llms*.txt` & GH profile. Promoted `62/62` `verify:blog-monetization` + `80/80` `verify:wellness-tools`; `19/19` harness, live WAF/E2E, GSC `518`, IndexNow `15/15` PASS. Review: **2026-12-18** / **2026-12-25..01-08**. Prior `12-09`: Wave 7–8.

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense Status (2026-12-05)**: Policy violations 0 (`{}`), user-owned PIN hold acknowledged/in progress (do NOT re-warn). Matured 7d (`11-28..12-04`): **$0.45** (`1,132` PV, `649` impr, `8` clicks, `$0.40` RPM; FR `$7.70`, CH `$6.75`, CA `$5.94`, DE `$2.09`, KR `$1.61`, JP `$1.20`, CN `$0.27`).
- GA4 (`11-28..12-04`): Bing `50` sess (`79` PV, `74–81%` eng), ChatGPT `6` (`83%`), Naver `6`, Ecosia `6`, DEV.to `2` (`28` PV, `100%`), Google `1` (`4` PV); `test_start=21` → `test_complete=11` (`52.4%`).
- 고체류 핵심 진입면: Stress Check, HSP Test, Future Self, 2048 Coach, IQ Test, Color Blindness, White Noise, K-pop Position.

## Current operating rules

- **전략 전환 (2026-12-05 Dual Track)**: Google 사이트맵 `518`개 슬림 유지(블로그 대량 복제 금지) + 외부 백링크/DEV.to·Disquiet·GitHub·GeekNews 유입 집중.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
