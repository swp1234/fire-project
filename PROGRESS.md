# DopaBrain current status

Updated: 2026-12-05 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-05 Waves 99–101 (220-Lab Milestone + 37 Impulse Cooldowns + Top-10 Linked 6-Lang + Opus 5.5 High Project Audit)
- **Waves 99–101 Live (`portal` `ccad4a8`, `root-domain` `d0344fc`)**: Upgraded top-10 most-linked labs (`547` blog bridges: `nvc-conflict-script-builder`, `sensory-overload-calm-kit`, `self-worth-evidence-builder`, `workplace-stress-triage`, `hypervigilance-safety-reset`, `abandonment-anxiety-soother`, `emotional-exhaustion-recovery`, `people-pleasing-fawn-decoder`, `functional-freeze-thaw-planner`, `emotional-trigger-decoder`, mut `#60`) to native 6-lang (`EN/KO/ZH/JA/DE/FR`); expanded **210 → 220 Labs (`CATALOG_COUNT=262`, `?mood=impulse` & SVG cooldowns `27 → 37`)** (+10 visceral labs: Airdrop FOMO, BNPL Trap, Salary Comparison, Texting Typing-Dots, Ex Hoovering, One-Sided Friendship, Shorts Autoplay, News Doomscrolling, AI Career Panic, All-or-Nothing Diet/Habit) + **+60 deep 6-lang guides (`1,804 → 1,864` blogs, `2,389` raw / `2,387` unique URLs `0` issues)**.
- **Verification & Distribution**: `19/19` harness, `60/60`+`26/26`+`52/52`+`11/11` mutations, `262/262` Playwright QA, live `390×844` prod E2E `6/6` PASS, IndexNow `82/82` `200 OK`, GSC `3/3` sitemaps, GH Release `v2026.12-220-labs-impulse-master`, Public Gist synced. Review: **2026-12-12** (funnel) / **2027-01-02** (SEO).
- **Opus 5.5 High Full Project Audit (`2026-12-05`, Waves 61–84 Matured)**:
  - **P0 GSC Quarantine**: `2,389` sitemap URLs (`0` errors) → **`1` Google indexed** (`/`; `/stress-check/` crawled `11-14` not indexed; `grounding-exercise` unknown). Bing (`50` sess, `74–81%` eng) & ChatGPT (`6` sess, `83%` eng) active. **Action: Freeze bulk templated blog waves; prune sitemaps to Top ~150–250 unique assets + shift to off-page backlinks (`devto` drove `14 PV/sess`, `100%` eng).**
  - **P0 Root SW Bug**: `projects/root-domain/sw.js` lacks `GET`, `isSameOrigin`, and `response.ok` guards (intercepts/caches cross-origin AdSense/GA4 & 404s); `portal/sw.js` lacks `response.ok` guard.
  - **P1 Monetization (`11-28..12-04`)**: AdSense **`$0.45/7d`** (`1,132` PV, `$0.40` RPM, `19.7%` coverage, `0` policy issues). FR `$7.70`/CH `$6.75`/CA `$5.94` vs CN `$0.27` (`517` PV = `45.7%`); GA4 direct `1,762` sess at `7.5%` eng — extend `ad-loader.js` beyond SG-only delay.
  - **P1 Bundle Bloat**: `blog-catalog-data.js` (`831 KB`), `wellness-lab-leads.json` (`531 KB`), `wellness-lab.js` (`527 KB`) — split per-locale JSON.

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense Status (2026-12-05)**: Policy violations 0 (`{}`), user-owned PIN hold acknowledged/in progress (do NOT re-warn). Matured 7d (`11-28..12-04`): **$0.45** (`1,132` PV, `649` impr, `8` clicks, `$0.40` RPM; FR `$7.70`, CH `$6.75`, CA `$5.94`, DE `$2.09`, KR `$1.61`, JP `$1.20`, CN `$0.27`).
- GA4 (`11-28..12-04`): Bing `50` sess (`79` PV, `74–81%` eng), ChatGPT `6` (`83%`), Naver `6`, Ecosia `6`, DEV.to `2` (`28` PV, `100%`), Google `1` (`4` PV); `test_start=21` → `test_complete=11` (`52.4%`).
- 고체류 핵심 진입면: Stress Check, HSP Test, Future Self, 2048 Coach, IQ Test, Color Blindness, White Noise, K-pop Position.

## Current operating rules

- **전략 전환 (2026-12-05 Audit)**: 템플릿 블로그/클론 랩 양산 중단 → (1) `root-domain/sw.js`·`portal/sw.js` 보안/캐시 가드 수정, (2) GSC 사이트맵 슬림화 + 오프페이지 백링크·커뮤니티 배포, (3) `ad-loader.js` 직접 0초 바운스 지연 & `wellness-lab.js` 로케일 분할.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
