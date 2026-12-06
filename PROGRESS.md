# DopaBrain current status

Updated: 2026-12-07 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-07 Wave 4 — 100% Curated Blog GEO (213/213), 30x 6-Lang Labs & MIT OSS #10
- **100% Curated Sitemap Answer-First GEO (`101 -> 213/213` blogs)**: Injected localized 12-language `<aside class="bm-key-takeaways">` blocks into all `112` missing sitemap blogs (`8/8` Playwright `390x844` PASS, zero TOC overlap); promoted `100%` (`keyTakeawaysCount === totalBlogs`) into `verify:blog-monetization` (`47/47` PASS).
- **Portal Wave 4 30x 6-Lang Wellness Labs (`portal` `2b4dbf7`, Pages `built`)**: Upgraded 30 high-intent EN/KO Wellness Labs across 5 batches (career/boundaries, weekend/sleep reset, circadian/focus, scroll/study, travel/medical/family) to full native `en/ko/zh/ja/de/fr` interactive UX (`120/120` Playwright `390x844` `fr/de/ja/zh` PASS); bumped `sw.js` `v26` (`dopabrain-portal-v26-wave4-100pct-blog-geo-30labs`), promoted `WAVE4_30_LABS` + `wave4-30labs-6lang-regression` (`verify:wellness-tools` `70/70` mut + Playwright PASS; `verify:portal-tools` clean).
- **MIT OSS #10, Gist & Root (`root-domain` `a04b32b`, Pages `built`)**: Published MIT **`swp1234/vanilla-kbd-search-filter`** (`394ee62`, `4/4` `node --test`, Pages `built`), 1 public Gist (`a11e1ea3`), updated `swp1234/swp1234` profile `README.md` (`faefab6`), `root-domain` `sameAs`/`llms*.txt`/`sw.js` `v13` (`root-domain-v13-wave4-oss10`).
- **Verification**: `verify:blog-monetization` `47/47`, `verify:wellness-tools` `70/70` + Playwright, `verify:root` `24/24` + `verify:root:mutations` `14/14`, `19/19` release harness (`verify:indexing-inventory`, `trust-audit`, `funnel-bridge` clean). Review: **2026-12-14** (UX/funnel) / **2026-12-21..01-04** (SEO).

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense Status (2026-12-05)**: Policy violations 0 (`{}`), user-owned PIN hold acknowledged/in progress (do NOT re-warn). Matured 7d (`11-28..12-04`): **$0.45** (`1,132` PV, `649` impr, `8` clicks, `$0.40` RPM; FR `$7.70`, CH `$6.75`, CA `$5.94`, DE `$2.09`, KR `$1.61`, JP `$1.20`, CN `$0.27`).
- GA4 (`11-28..12-04`): Bing `50` sess (`79` PV, `74–81%` eng), ChatGPT `6` (`83%`), Naver `6`, Ecosia `6`, DEV.to `2` (`28` PV, `100%`), Google `1` (`4` PV); `test_start=21` → `test_complete=11` (`52.4%`).
- 고체류 핵심 진입면: Stress Check, HSP Test, Future Self, 2048 Coach, IQ Test, Color Blindness, White Noise, K-pop Position.

## Current operating rules

- **전략 전환 (2026-12-05 Dual Track)**: Google 사이트맵 `518`개 슬림 유지(블로그 대량 복제 금지) + 외부 백링크/DEV.to·Disquiet·GitHub·GeekNews 유입 집중.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
