# Data Decision Baseline

This file keeps only evidence that still changes a product, traffic, or release decision. Full release narratives remain in Git history and child repositories; raw responses and console output belong in ignored reports.

## Current account state — 2026-12-13 KST

- Goal: `$1.40` / 7 complete days (`$0.20/day`) interim, scaling toward `$1.00/day`.
- Matured 7d (`2026-12-06..12-12`): AdSense **$0.57 / 7d** (`+26.7%` vs `$0.45` prior 7d; `0` policy issues). Post-P0 (`12-11..12-12`) RPM jumped to `$1.65` (`37.31%` cov) & `$1.01` (`19.03%` cov) as bot PVs fell `~160→55/day`.
- Country RPM (`28d 11-15..12-12`): FR `$5.48`, CH `$5.32`, GE `$5.07`, CA `$4.23`, DE `$2.05`, JP `$2.05` (7d `$4.76`), KR 7d `$3.00`, US 7d `$2.40` (`54.5%` cov), CO 7d `$1.50` (`68.4%` cov), Mobile `$1.08` vs Desktop `$0.24`, CN `$0.38`.
- GA4 (`11-15..12-12`): `cn.bing` `24` (`66.7%` eng), Bing `21` (`76.2%`), Ecosia `11` (`63.6%`), Naver `10`, DDG `2` (`826s`), Brave `2` (`626s`), GeekNews `3`, ChatGPT `1` (`89s`); top pages: `/stress-check/`, `/hsp-test/`, `zh/dopamine-detox`, `/portal/`, `/future-self/`, `wellness-lab`, `dopamine-detox-protocol` (`106.9s`), `/attachment-style/`, `2048/coach`.
- GSC (`2026-12-13`): `523` sitemap URLs (`521` unique, `0` errors) → `/` indexed (`12-02`); 7 core pages `Crawled - currently not indexed`; `/portal/`, `wellness-lab.html` `unknown to Google`. Root `404.html` now recovers `/past-life-test` & `/raise-myself`.
- Account constraints: AdSense PIN hold is user-acknowledged/in-progress — do **not** re-warn or ask; focus only on human traffic quality, Google de-quarantine, and conversion telemetry.

## Measurement rules

- Exclude deployment day and incomplete KST days from comparisons.
- **No premature ROI/effect checks**: NEVER evaluate or declare success/failure of monetization, CRO, or SEO edits within hours or `<7` complete KST days after deployment. Wait at least **7 full KST days (`+ >=20` qualified views)** for CTA/telemetry/affiliate changes, and **14–28 full days** for indexing, hub linking, `hreflang`, and AdSense RPM trends before drawing conclusions.
- Exclude `127.0.0.1` test traffic, Singapore desktop Direct scan traffic, and the 2026-08-06 spike from demand, engagement, and monetization decisions.
- Ignore synthetic `page_engage`, client-authored ad-impression events, hidden-surface views, fabricated proof, and action events whose current source cannot emit them.
- Keep a route when it has credible Organic acquisition or a real qualified action. Retire only when a working action event remains at zero and acquisition has no credible signal after full maturation.

## Active monetization tracking & maturation gates

| Deployed | Workstream & scope | Pre-change baseline | Primary tracking metrics | Earliest review |
|---|---|---|---|---|
| 2026-12-05..09 | Dual Track + GSC Hygiene + Waves 1–8 (`portal` `19f32dd`..`c82490f`, `root` `536e00f`..`177161a`, `3` apps): Sitemaps `2,389→518`, `1,791` `noindex`, `80/80` 8-lang, `63` CTA fixes, OSS #2–12 | `$0.45/7d`, GSC `1` idx/`2.09k` unidx | `518`-URL re-indexing, PNG shares, DE/FR/JA/ES/PT RPM | `12-16` / `12-23..01-06` |
| 2026-12-10 | **P0 Root-Cause Profitability Fix (`portal` `e9a0ca1`, `root` `fa7e2bf`, 20 submodules)**: `ad-loader.js` (`isAutomatedBrowser`, `6s`/`2.5s` `isDirectAppBounceRisk`) on `67` pages; `4` Cloudflare WAF rules | 28d `11-12..12-09`: `24%` `127.0.0.1`, `92.6%` Direct bot, `$0.31` RPM | Bot PV drop, Direct eng, cov & RPM | `2026-12-17` / `2026-12-24..01-07` |
| 2026-12-11 | **P1–P9 Zero Raw AdSense, 265+ Leaks, 23 Active Bridges, OSS #13–14 & 144 8-Lang (`portal` `f131d6f` `v41`, `root` `ae8f664`, `23` apps)**: `1,857` `ad-loader.js`; `265+` leaks; `6` PNG cards + `23` active `220` bridges; `144` 8-lang; OSS #13–14 | `1,857` raw, `265+` leaks, `23` stale-60, `64` 8-lang | Direct cov, Auto Ads RPM, ES/PT & OSS | `2026-12-18` / `2026-12-25..01-08` |
| 2026-12-12 | **Wave P10 (`portal` `689340e` `v42`, `root` `af2bb23`, `stress-check` `f9c627d`, `hsp-test` `cc0d086`, `future-self` `8bb260e`, `iq-test` `093ce2a`, OSS #15 `2318bbd`)**: `+20` Wave 13 ES/PT (`164` 8-lang); `4` core flagship `220` bridges + SW bumps; `vanilla-color-jnd` (`v1.0.0`) + `llms*.txt`/README | `144` 8-lang, `0/4` core bridges, `14` OSS | Core flagship → lab CTR, ES/PT RPM, OSS referrals | **`2026-12-19`** / **`2026-12-26..01-09`** |
| 2026-12-13 | **Wave P11 (`portal` `0aaf2ca` `v43`, `root` `4a8a5ae` `v20`)**: Static canonical & instant-paint (`portal/`, `tools/`, `i18n.js`), `/past-life-test` & `/raise-myself` 404 aliases; `+5` Dec 2026 labs (`220→225`, `?mood=new5`); `+20` Wave 14 ES/PT (`184` 8-lang); Root `.fresh-highlights` & Portal `#whats-new-section` + `BLOG_DATA`/TOC `noindex` cleanup + `country-content.js` 225-Labs | `0` portal idx, `220` labs, `75/101` `BLOG_DATA` `noindex` | Portal/Lab indexing (`523` GSC / `9` IndexNow), `#whats-new`/`.fresh` CTR, ES/PT & Tier-1 RPM | **`2026-12-20`** / **`2026-12-27..01-10`** |

## Portfolio decisions still in force

| Area | Current decision | Evidence or condition |
|---|---|---|
| Home | Keep Stress Check, HSP Test and 2048 Coach primary; focused picks secondary | Portfolio reset preserved the strongest valid search/action paths |
| Crawl | **Focused Sitemap Cohort (`518` URLs: `27` root + `278` portal + `213` blog); disk HTML stays `200 OK`** | `2026-12-05` pruned `-78.3%` bloat (`blog 1,864→213`) keeping 100% verifier + 63 GA4 Organic + 2027/impulse flagships, `31/31` bloat-guard mut |
| Blog | Enforced `[180..300]` blog sitemap bounds; freeze templated 6-lang clones until Google indexing recovers | GSC quarantine (`1,604` Discovered + `202` Crawled not indexed) vs Bing/DEV.to high engagement; Wait until `2026-12-19..2027-01-02` |
| Infra/SW | Add `GET` + `isSameOrigin` + `response.ok` guards to `root-domain/sw.js` & `response.ok` to `portal/sw.js`; split `wellness-lab.js` (`527 KB`) per locale | `2026-12-05` Audit caught global origin SW intercepting cross-origin AdSense/GA4 and 404s |
| Games | Keep playable routes but suspend ad rewards/manual units during restriction | Game actions can be valid; ad exchange and adjacent-click risk cannot |
| Reflections | Keep only disclosed scoring, visible limits, private stage telemetry and focused next actions | Unsupported ratings, percentiles, diagnoses and capability claims are not performance assets |
| Retirements | Word Scramble, MBTI Career, Seollal, Brainrot, Delulu, Hail Mary, Luck Meter, Sleep Animal, Rizz Score and Red Flag stay retired | Their qualified action/search evidence did not justify the stale experiences |

## Measured paths awaiting enough post-release evidence

| Path | Baseline and next comparison |
|---|---|
| HSP → Sensory Reset | Use actual 50%-visible CTA exposure → click → generate; wait for 20 qualified views (first click-user diagnostic 8%). |
| Palworld / Routine / Future Self | Preserve valid guides/destinations; compare qualified view → action after 20 qualified users. |
| Doomscrolling → Stress Check | Preserve US-oriented guide; compare qualified reset view/use and Stress Check click after 20 views. |
| K-pop guide → roster/test | Preserve valid path, exclude pre-reset fake proof/ad-lock events. |

## Invalid-traffic containment program — 2026-09-03 onward

- Root/shared surfaces and focused products keep either one Auto Ads loader or an explicit dated suspension marker with zero ad code. Manual units, direct pushes, paid-impression guesses and ad-for-result exchanges are forbidden; `0 critical / 14 high` baseline preserved across suspended apps. Extend `ad-loader.js` direct-scan delay beyond SG-only to curb CN/direct 0s bounce dilution (`45.7%` PV at `$0.27` RPM).

## Verification baseline

- **2026-12-10..11 P0–P9 (`portal` `f131d6f` `v41`, `root` `ae8f664`, `23` apps, OSS #14 `91fd0eb`)**: `verify-kpop-position`, `verify:blog-monetization` `63/63`, `verify:wellness-tools` `83/83` (`46/46` `390x844`), `19/19` `harness:release`, live `15/15`, OSS #14 `7/7`. Gates: `12-18` / `12-25..01-08`.
- **2026-12-12 Wave P10 (`portal` `689340e` `v42`, `root` `af2bb23`, `stress-check` `f9c627d`, `hsp-test` `cc0d086`, `future-self` `8bb260e`, `iq-test` `093ce2a`, OSS #15 `2318bbd`)**: `verify-future-self-funnel` `15/15`, `verify:blog-monetization` `63/63`, `verify:wellness-tools` `84/84` (`wave13-es-pt-20labs-regression`, `45/45` `390x844` `0px`), `13/13` local suites PASS, `7/7` Pages `built`, CF purged, live `14/14` (`0` ad leaks), OSS #15 `8/8` + `200` PASS. Gates: **2026-12-19** / **2026-12-26..01-09**.
- **2026-12-13 Wave P11 (`portal` `0aaf2ca` `v43`, `root` `4a8a5ae` `v20`)**: `verify:root` `24/24` + `14/14`, `verify:blog-monetization` `66/66`, `verify:wellness-tools` `86/86` (`wave14`+`new5`), `verify:indexing-inventory` `521/0`, `verify-ux-e2e` PASS (`390x844`/`1440x900`), `13/13` suites PASS, `2/2` Pages `built`, live `8/8` (`200 OK`), GSC `523` (`3/3`) & IndexNow `9/9` (`200`). Gates: **2026-12-20** / **2026-12-27..01-10**.
