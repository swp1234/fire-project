# DopaBrain current status

Updated: 2026-12-06 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-06 SW Guard Hardening, 20x 6-Lang Labs, Reading TOC/Bookmarks & MIT OSS #5–#6
- **Standalone SW Hardening & Flagship GEO (`29` SW + `7` flagships pushed)**: Enforced AdSense/telemetry-safe `GET` + `same-origin` + `response.ok`/`basic` fetch guards across 29 active non-suspended apps; added RSS discovery & `sameAs` on 7 core flagships; fixed `verify-stress-core.js` SW regex & promoted `active-app-sw-guard-removed` into `verify-blog-monetization.js`.
- **Portal 6-Lang Interactive & UX (`portal` `cd09aae`, Pages `built`)**: Upgraded **20 EN/KO-only Wellness Labs** (`80/80` Playwright `390x844` `fr/de/ja/zh` pass) eliminating binary fallbacks; added 3px `#bmReadProgress` + 12-lang collapsible `#bmToc` (`blog-monetization.js`/`.css`), local `★ Saved` bookmarks (`db_wl_saved_v1`) + `/` search shortcut + `aria-live` on `wellness-lab.html` (`109.8KB` < `120KB`), `12/12` blog hub RSS links, SW `v23`.
- **Technical GEO, MIT OSS & Root (`root-domain` `c81b94c`, Pages `built`)**: Published MIT OSS **#5 `swp1234/vanilla-web-audio-noise`** (`3/3` tests, `dopabrain.com/...` `200 OK`) & **#6 `swp1234/vanilla-sw-guard`** (`4/4` tests, `dopabrain.com/...` `200 OK`), Gist `6cc8ff5e`, updated `swp1234/swp1234` profile README, `sameAs`, `llms*.txt`, SW `v10`.
- **Verification**: `verify:blog-monetization` `44/44` mut, `verify:wellness-tools` `66/66` mut + Playwright, `verify:portal-tools`, `verify:root` `24/24`+`14/14`, `19/19` release harness, `trust-audit` clean (`52 clean / 67 skip`), `funnel-bridge` clean (`4,864` files), `518` sitemap rows `0` issues. Review: **2026-12-13** (UX/funnel) / **2026-12-20..01-03** (SEO).

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense Status (2026-12-05)**: Policy violations 0 (`{}`), user-owned PIN hold acknowledged/in progress (do NOT re-warn). Matured 7d (`11-28..12-04`): **$0.45** (`1,132` PV, `649` impr, `8` clicks, `$0.40` RPM; FR `$7.70`, CH `$6.75`, CA `$5.94`, DE `$2.09`, KR `$1.61`, JP `$1.20`, CN `$0.27`).
- GA4 (`11-28..12-04`): Bing `50` sess (`79` PV, `74–81%` eng), ChatGPT `6` (`83%`), Naver `6`, Ecosia `6`, DEV.to `2` (`28` PV, `100%`), Google `1` (`4` PV); `test_start=21` → `test_complete=11` (`52.4%`).
- 고체류 핵심 진입면: Stress Check, HSP Test, Future Self, 2048 Coach, IQ Test, Color Blindness, White Noise, K-pop Position.

## Current operating rules

- **전략 전환 (2026-12-05 Dual Track)**: Google 사이트맵 `518`개 슬림 유지(블로그 대량 복제 금지) + 외부 백링크/DEV.to·Disquiet·GitHub·GeekNews 유입 집중.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
