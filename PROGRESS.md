# DopaBrain current status

Updated: 2026-12-05 KST. Release history: `memory/data-check-log.md`; ops loop: `dopabrain-growth-ops`.

## Latest release: 2026-12-05 Opus 5.5 High Audit P0–P2 Live Remediation + Waves 99–101
- **Audit P0/P1/P2 Remediated Live (`root-domain` `a552ab9`, `portal` `f30a0a1`, `mbti-love` `e9ecb5f`, `puzzle-2048` `e447620`)**:
  - **P0 SW Guards**: Hardened `root-domain/sw.js` (`v7` — `GET`, same-origin, HTML/locale network-first, `response.ok && type==='basic'`) & `portal/sw.js` (`v19` — `response.ok && basic`), promoted to `verify-root-focus.js` & `verify-blog-monetization.js` (`30/30` mut).
  - **P1 RPM & Bundle**: Added `direct_blog_bounce_guard` (`3s` visibility / instant interaction) in `ad-loader.js` + split `wellness-lab.js` (`526.8 KB → 102.4 KB`, `-81%`) into 11 lazy JSON files (`wellness-lab-data/{lang}.json`), enforced `<120 KB` ceiling (`61/61` mut `#61`).
  - **P2 404/Schema/Repo Hygiene**: Recovered all 14 GA4 `page_not_found` paths in `404.html` (`/attachment-style-test`, `/stress-level-check`, `/legal`, `/impressum`, etc.), added `HTTP 200` E-E-A-T aliases (`/about/`, `/privacy-policy/`, `/terms/`), switched `portal/blog/index.html` schema to `CollectionPage` (`2026-12-05`), refreshed `mbti-love`/`puzzle-2048` 90d `dateModified`, re-attached 3 detached retired repos (`luck-meter`, `mbti-career`, `sleep-animal` → `master`). Live Playwright P0/P1/P2 E2E 100% PASS!
- **Waves 99–101 Live**: `220` Labs (`CATALOG=262`, `37` impulse/SVG cooldowns), top-10 linked labs native 6-lang (`547` bridges), `1,864` blogs (`2,389` URLs `0` issues), IndexNow `82/82` `200`, GSC `3/3`, GH Release `v2026.12-220-labs-impulse-master`. Review: **2026-12-12** (funnel/RPM) / **2027-01-02** (SEO).

## Target and status

- Target: `$1.40` / 7 completed days (`$0.20/day`).
- **AdSense Status (2026-12-05)**: Policy violations 0 (`{}`), user-owned PIN hold acknowledged/in progress (do NOT re-warn). Matured 7d (`11-28..12-04`): **$0.45** (`1,132` PV, `649` impr, `8` clicks, `$0.40` RPM; FR `$7.70`, CH `$6.75`, CA `$5.94`, DE `$2.09`, KR `$1.61`, JP `$1.20`, CN `$0.27`).
- GA4 (`11-28..12-04`): Bing `50` sess (`79` PV, `74–81%` eng), ChatGPT `6` (`83%`), Naver `6`, Ecosia `6`, DEV.to `2` (`28` PV, `100%`), Google `1` (`4` PV); `test_start=21` → `test_complete=11` (`52.4%`).
- GSC (`2026-12-05`): `2,389` submitted URLs → `1` Google indexed (`/`). Next strategic lever: **Focused Sitemap Pruning vs Off-Page Backlinks**.

## Current operating rules

- **전략 전환 (2026-12-05 Audit)**: Google 색인 회복 전까지 템플릿 블로그 양산 동결 → 사이트맵 슬림화 검토 및 외부 백링크/커뮤니티 배포 우선.
- Keep 36 legacy apps in invalid-traffic suspension contract.
- Preserve user-owned `projects/attachment-style/{clarity.html,css/clarity.css,js/clarity.js}` untouched.
