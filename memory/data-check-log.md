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
| 2026-12-10..11 | **P0–P9 Zero Raw AdSense & Bot Guard (`portal` `f131d6f` `v41`, `root` `ae8f664`, `23` apps, OSS #13–14)**: `ad-loader.js` bot/6s/2.5s guards; `1,857` raw AdSense & `265+` leak fixes; `23` `220` bridges; `144` 8-lang; `4` CF WAF rules | `24%` `127.0.0.1`, `$0.31` RPM, `1,857` raw, `265+` leaks | Bot PV drop, Direct cov/RPM, ES/PT & OSS | `2026-12-18` / `2026-12-25..01-08` |
| 2026-12-12 | **Wave P10 (`portal` `689340e` `v42`, `root` `af2bb23`, `stress-check`/`hsp-test`/`future-self`/`iq-test`, OSS #15)**: `+20` Wave 13 ES/PT (`164` 8-lang); `4` core `220` bridges; `vanilla-color-jnd` (`v1.0.0`) | `144` 8-lang, `0/4` core bridges | Core → lab CTR, ES/PT RPM | **`2026-12-19`** / **`2026-12-26..01-09`** |
| 2026-12-13 | **Waves P11–P22 (`portal` `243b4f3` `v51`, `root` `394dfaa` `v22`, `36` child app pushes)**: **225/225** 8-lang + `FAQPage` Labs, **211/213** `FAQPage` + `100%` `hreflang>=2` blogs, 12-lang Story Cards (`tool-story-card.js` `SAVED_LABELS` + `stress-check`/`hsp-test`/`future-self` + `6` Wave P19 apps), `225` unified (`portal`/`root` 12-lang `explore`/5 flagship tools/`ick-factor`/`26` apps), `seollal-greetings` `hreflang`/bridge, zero suspended links (`name-match`/`seollal`), PNG JSON-LD across `16` apps | `0` idx, `164` 8-lang, stale `50–220` counts, `2` suspended links, `16` SVG JSON-LD | Indexing (`523` GSC / `+16` IndexNow), Rich Results FAQ + PNG image, ES/PT & Story Card share CTR | **`2026-12-20`** / **`2026-12-27..01-10`** |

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
- **2026-12-13 Waves P11–P22 (`portal` `243b4f3` `v51`, `root` `394dfaa` `v22`, `36` child app pushes)**: `verify:root` `24/24`+`14/14`, `verify:blog-monetization` `77/77` (`faqpage>=210`, zero suspended links / SVG JSON-LD / `60`, `blog hreflang>=2`), `verify:wellness-tools` `92/92` (`225/225` 8-lang + `FAQPage`, `SAVED_LABELS`), `verify:future-self-funnel` `17/17`, `verify:indexing-inventory` `521/0`, `verify:i18n-contracts` `14/14`, `verify:adsense-contract` `11/11`, `verify:stress-plan`, `verify:kpop-position`, `verify:stress-response` `20/20`, `verify-seollal-retirement` `12/12`, `verify-emotion-regulation-planner`, Pages `built`, live `200 OK`, GSC `523`, IndexNow `+16`. Gates: **2026-12-20** / **2026-12-27..01-10**.
