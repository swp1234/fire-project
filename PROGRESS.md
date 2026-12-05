# DopaBrain current status

Updated: 2026-12-05 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-05 GEO RSS Syndication, 20x 6-Lang Labs, 101 Takeaways & 4 MIT OSS Live
- **Content & UX (`portal` `8c0a93c`→`6b6c241`, Pages `built`)**: Shipped **7 RSS 2.0 feeds** (`blog/feed.xml` + `en,ko,ja,zh,de,fr`) & `focused-guides-index.json` (`213`); launched `#bmNextGuides` same-locale internal recommender; upgraded **20 high-intent Wellness Labs** (`8` GA4 + `12` blog/funnel) to native 6-language interactive UX; expanded Answer-First `.bm-key-takeaways` to **101/213** guides (`+89` today); added `#labShareBtn` on `wellness-lab.html`, 12-lang `#bmShareBar`, `213/213` quick-checks & `x-default`, and `15` hub pills; bumped SW `v22`.
- **Technical GEO & OSS Backlinks (`root-domain` `cfeba3f`, Pages `built`)**: Published MIT OSS **#3 `swp1234/svg-impulse-cooldown`** & **#4 `swp1234/vanilla-i18n-zero`** (`dopabrain.com/...` `200 OK`), 2 Gists, `llms*.txt` RSS links, `sameAs`, SW `v9`, and GitHub Release `v2026.12-geo-rss-6lang-oss`.
- **Verification**: `verify:blog-monetization` `41/41` mut, `verify:wellness-tools` `64/64` mut + Playwright, `verify:root` `24/24`+`14/14`, `19/19` release harness, `trust-audit` clean, Wave B `390x844` E2E pass, live HTTP `200 OK`.
- **Baseline & Review (`19f32dd`..`6b6c241`)**: Sitemaps stay slim at `518` URLs (`blog 213`). Review: **2026-12-12** (funnel) / **2026-12-19..01-02** (SEO).

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense Status (2026-12-05)**: Policy violations 0 (`{}`), user-owned PIN hold acknowledged/in progress (do NOT re-warn). Matured 7d (`11-28..12-04`): **$0.45** (`1,132` PV, `649` impr, `8` clicks, `$0.40` RPM; FR `$7.70`, CH `$6.75`, CA `$5.94`, DE `$2.09`, KR `$1.61`, JP `$1.20`, CN `$0.27`).
- GA4 (`11-28..12-04`): Bing `50` sess (`79` PV, `74–81%` eng), ChatGPT `6` (`83%`), Naver `6`, Ecosia `6`, DEV.to `2` (`28` PV, `100%`), Google `1` (`4` PV); `test_start=21` → `test_complete=11` (`52.4%`).
- 고체류 핵심 진입면: Stress Check, HSP Test, Future Self, 2048 Coach, IQ Test, Color Blindness, White Noise, K-pop Position.

## Current operating rules

- **전략 전환 (2026-12-05 Dual Track)**: Google 사이트맵 `518`개 슬림 유지(블로그 대량 복제 금지) + 외부 백링크/DEV.to·Disquiet·GitHub·GeekNews 유입 집중.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
