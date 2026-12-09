# DopaBrain current status

Updated: 2026-12-09 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-09 — Wave 7–8 Revenue Amplification, 63 Blog Leak Fixes, 8 DE/FR/ZH/JA Blogs & 40 ES/PT Labs
- **Flagships, Blogs & 8-Lang Labs (`hsp-test` `fe68f1e` `sw v8`, `stress-type` `5d16e92` `sw v4`, `biorhythm` `a1d104c` `sw v3`, `portal` `c82490f` `sw v31`, `root-domain` `177161a` `sw v17`)**: Plugged 63 ad-suspended blog CTA leaks (`58` unpinned + `5` `/eq-test/` → active Auto Ads); upgraded `/hsp-test/reset.html` (1080×1920 PNG + 3 labs), `/stress-type/` (static canonical fix, `zone_count` privacy fix, PNG), and `/biorhythm/` (12-lang Cycle Matrix + 3 labs); enriched 20 high-RPM blogs (12 Wave 7 DE/ZH/JA/KO + 8 Wave 8 DE/FR/ZH/JA) + `sitemap.xml`/7 RSS; expanded 40 Wellness Labs (20 Wave 7 + 20 Wave 8) to native 8-lang (`+es/+pt`, `80/80` Playwright 390×844). Prior `12-08`: TokenLedger v10.1, Wave 6 `220/220` Story Cards + 24 ES/PT Labs.
- **Verification & Guards**: Promoted `AD_SUSPENDED_CTA_SLUGS` (`+eq-test`, `55/55` `verify:blog-monetization`), `WAVE7_ES_PT_20_SLUGS` + `WAVE8_ES_PT_20_SLUGS` (`78/78` `verify:wellness-tools`), `verify-id-emotion-action-path.js` slice (`15/15`), and `verify-zh-cognitive-distortions.js` `.thought-check h2` scroll; `verify:portal-tools`, `verify:indexing-inventory` (`516`/0), `verify:adsense-contract` (`11/11`), `verify:portal-auto-ads-only` (`9/9`), `verify:i18n-contracts` (`14/14`), `trust-audit`, `funnel-bridge`, live `12/12` `200 OK`, IndexNow `200`, GSC `518`. Review: **2026-12-16** / **2026-12-23..01-06**.

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense Status (2026-12-05)**: Policy violations 0 (`{}`), user-owned PIN hold acknowledged/in progress (do NOT re-warn). Matured 7d (`11-28..12-04`): **$0.45** (`1,132` PV, `649` impr, `8` clicks, `$0.40` RPM; FR `$7.70`, CH `$6.75`, CA `$5.94`, DE `$2.09`, KR `$1.61`, JP `$1.20`, CN `$0.27`).
- GA4 (`11-28..12-04`): Bing `50` sess (`79` PV, `74–81%` eng), ChatGPT `6` (`83%`), Naver `6`, Ecosia `6`, DEV.to `2` (`28` PV, `100%`), Google `1` (`4` PV); `test_start=21` → `test_complete=11` (`52.4%`).
- 고체류 핵심 진입면: Stress Check, HSP Test, Future Self, 2048 Coach, IQ Test, Color Blindness, White Noise, K-pop Position.

## Current operating rules

- **전략 전환 (2026-12-05 Dual Track)**: Google 사이트맵 `518`개 슬림 유지(블로그 대량 복제 금지) + 외부 백링크/DEV.to·Disquiet·GitHub·GeekNews 유입 집중.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
