# Data Decision Baseline

This file keeps only evidence that still changes a product, traffic, or release decision. Full release narratives remain in Git history and child repositories; raw responses and console output belong in ignored reports.

## Current account state — 2026-12-05 KST

- Goal: `$1.40` / 7 complete days (`$0.20/day`) interim, scaling toward `$1.00/day`.
- Matured 7d (`2026-11-28..12-04`, Waves 61–84): AdSense **$0.45 / 7d** (`+10%` vs `$0.41` prior 7d; `1,132` PV, `649` impr, `8` clicks, `$0.40` RPM, `19.7%` coverage, `0` policy issues).
- Country RPM signal (`11-28..12-04`): FR `$7.70`, CH `$6.75`, CA `$5.94`, DE `$2.09`, KR `$1.61`, JP `$1.20` vs CN `$0.27` (`517` PV = `45.7%` share).
- GA4 (`11-28..12-04`): Bing `50` sess (`79` PV, `74–81%` eng), ChatGPT `6` (`83%`), Naver `6`, Ecosia `6`, DEV.to `2` (`28` PV, `100%`), Google `1` (`4` PV); Direct `1,762` sess (`7.5%` eng — 0–3s bot/scan hits to `/` & legacy ZH blogs). `test_start=21` → `test_complete=11` (`52.4%`).
- GSC (`2026-12-05`): `2,389` sitemap URLs (`0` errors) → **`0` indexed in sitemaps, `1` total indexed (`/`)**; `/stress-check/` crawled `11-14` not indexed; `grounding-exercise` unknown.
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
| 2026-11-12..12-04 | Foundation + Waves 1–98 (`92ac7ff`..`a6d4f96`): `127.0.0.1`/SG WAF, `210` Labs, `1,804` clones → freeze clones | `$0.22→$0.52/7d` | Bing `50` (`80%`), `impulse_*`, FR/DE/ZH engagement & RPM | `12-05` / `01-01` |
| 2026-12-05..07 | Dual Track + Waves 1–5 (`portal` `19f32dd`..`c7bea4f`, `root` `536e00f`..`1fc25ff`): Sitemaps `2,389→518`, 7 RSS, `213` GEO, `207` labs 6-lang, OSS #2–10 | `$0.45/7d`, GSC `1` idx | `blog_share_click`, RSS/OSS referrals, `518`-URL re-indexing | `12-14` / `12-21..01-04` |
| 2026-12-08 | **GSC Hygiene, TokenLedger v10.1 & Wave 6 (`tokenledger` `894b98d7`, `portal` `6ddf082`/`e58729b`, `root` `b5de63a`/`835e73f`)**: `1,791` uncurated blogs `noindex`, `1,278` hreflang/`281` `<a>` fixed; `220/220` 6-lang + Story Cards + Top 24 `+es/+pt` labs; 11 blogs/RSS refreshed; OSS #11–12 | GSC `1` idx/`2.09천` unidx | GSC Validate Fix drops, Direct bounce eng, `220/220` FR/DE/JA/ES/PT lab conversion | `12-15` / `12-22..01-05` |
| 2026-12-09 | **Wave 7–8 Flagships, 63 Blog Leak Fixes, 20 Blogs & 40 ES/PT Labs (`hsp-test` `fe68f1e`, `stress-type` `5d16e92`, `biorhythm` `a1d104c`, `portal` `c82490f`, `root` `177161a`)**: Rewired `63` ad-suspended CTAs → Auto Ads; upgraded 3 flagships; 20 blogs + 40 Labs `+es/+pt` (`80/80`) | `12-08` `$0.17` (`$0.96` RPM) | PNG shares, Wellness bridges, DE/FR/ZH/JA blog & ES/PT lab RPM | `12-16` / `12-23..01-06` |
| 2026-12-10 | **P0 Root-Cause Profitability Fix (`portal` `e9a0ca1`, `root` `fa7e2bf`, 20 submodules)**: `ad-loader.js` (`isAutomatedBrowser`, `6s`/`2.5s` `isDirectAppBounceRisk`) on `67` pages; `4` Cloudflare WAF rules | 28d `11-12..12-09`: `24%` `127.0.0.1`, `92.6%` Direct bot, `$0.31` RPM | Bot PV drop, Direct eng, cov & RPM | `2026-12-17` / `2026-12-24..01-07` |
| 2026-12-11 | **P1–P9 Zero Raw AdSense, 265+ Leaks, 23 Active Bridges, OSS #13–14 & 144 8-Lang (`portal` `f131d6f` `v41`, `root` `ae8f664`, `23` apps)**: `1,857` `ad-loader.js`; `265+` leaks; `6` PNG cards + `23` active `220` bridges; `144` 8-lang; OSS #13–14 | `1,857` raw, `265+` leaks, `23` stale-60, `64` 8-lang | Direct cov, Auto Ads RPM, ES/PT & OSS | `2026-12-18` / `2026-12-25..01-08` |
| 2026-12-12 | **Wave P10 (`portal` `689340e` `v42`, `root` `af2bb23`, `stress-check` `f9c627d`, `hsp-test` `cc0d086`, `future-self` `8bb260e`, `iq-test` `093ce2a`, OSS #15 `2318bbd`)**: `+20` Wave 13 ES/PT (`164` 8-lang); `4` core flagship `220` bridges + SW bumps; `vanilla-color-jnd` (`v1.0.0`) + `llms*.txt`/README | `144` 8-lang, `0/4` core bridges, `14` OSS | Core flagship → lab CTR, ES/PT RPM, OSS referrals | **`2026-12-19`** / **`2026-12-26..01-09`** |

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

- **2026-12-07..08 Wave 4–6 (`portal` `2b4dbf7`..`e58729b`, `root` `a04b32b`..`835e73f`, `tokenledger` `8c5f540`)**: `213/213` Answer-First GEO, `207/207` 6-lang + Top 24 8-lang labs, `verify:blog-monetization` `54/54`, `verify:wellness-tools` `76/76`, `verify:indexing-inventory` (`516`/0), `19/19` harness PASS.
- **2026-12-09 Wave 7–8 (`portal` `c82490f`, `root` `177161a`)**: `verify:blog-monetization` `55/55`, `verify:wellness-tools` `78/78`, `19/19` harness, GSC `518`. Gates: `12-16` / `12-23..01-06`.
- **2026-12-10..11 P0–P9 (`portal` `f131d6f` `v41`, `root` `ae8f664`, `23` active apps, `kpop`/`detox`/`fortune`/`animal`, OSS #14 `91fd0eb`)**: `verify-kpop-position`, `verify:blog-monetization` `63/63`, `verify:wellness-tools` `83/83` (`46/46` `390x844`), `19/19` `harness:release`, live `15/15` (`0px`/0 ad leaks), OSS #14 `7/7` + `200` PASS. Gates: `12-18` / `12-25..01-08`.
- **2026-12-12 Wave P10 (`portal` `689340e` `v42`, `root` `af2bb23`, `stress-check` `f9c627d`, `hsp-test` `cc0d086`, `future-self` `8bb260e`, `iq-test` `093ce2a`, OSS #15 `2318bbd`)**: `verify-future-self-funnel` `15/15`, `verify:blog-monetization` `63/63`, `verify:wellness-tools` `84/84` (`wave13-es-pt-20labs-regression`, `45/45` `390x844` `0px`), `13/13` local suites PASS, `7/7` Pages `built`, CF purged, live `14/14` (`0` ad leaks), OSS #15 `8/8` + `200` PASS. Gates: **2026-12-19** / **2026-12-26..01-09**.
