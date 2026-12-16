# Data Decision Baseline

This file keeps only evidence that still changes a product, traffic, or release decision. Full release narratives remain in Git history and child repositories; raw responses and console output belong in ignored reports.

## Current account state — 2026-12-16 KST

- Goal: `$1.40` / 7 complete days (`$0.20/day`) interim, scaling toward `$1.00/day`. AdSense OAuth token returned `invalid_grant` on `2026-12-15` (re-auth deferred to user); prior 7d baseline (`12-06..12-12`): `$0.57` (`+26.7%`), RPM `$1.65`/`$1.01`, `0` policy violations.
- GA4 (`28d` checked `2026-12-15`): `bing/organic` `120` sess (`74.2%` eng, `181.7s`), `cn.bing` `100` (`73%`), `ecosia` `24` (`66.7%`), `chatgpt.com` `18` (`88.9%`), `m.search.naver`+`naver` `30` (`62.5–71.4%`), `duckduckgo` `12` (`66.7%`), `google/organic` `7` (`71.4%`). Top non-direct engaged pages: `zh/dopamine-detox-guide` (`31` eng/`39`), `/stress-check/` (`24`/`25`), `fr/jeux-entrainement-cerveau-2026` (`13`/`25`), `/future-self/` (`13`/`13`), `/hsp-test/` (`11`/`11`), `/attachment-style/` (`8`/`8`), `/iq-test/` (`7`/`7`).
- GSC (`2026-12-16`): `https://dopabrain.com/` `6` clicks / `21` impr (CTR `28.6%`, pos `1.4`). Submitted `624` URLs (`29` root + `300` portal + `295` blog, `0` warnings / `0` errors); `112` changed/restored URLs submitted via IndexNow (`HTTP 200 ok=true`).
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
| 2026-12-05..11 | Dual Track + GSC Hygiene + P0–P9 Zero Raw AdSense (`portal` `f131d6f`, `root` `ae8f664`, `23` apps, OSS #2–14): `518` slim sitemaps, `1,857` raw AdSense & bot/6s/2.5s guards, `144` 8-lang labs, WAF | `$0.45/7d`, `24%` `127.0.0.1` | `518`-URL idx, Direct RPM, ES/PT | `12-16` / `12-25..01-08` |
| 2026-12-12 | **Wave P10 (`portal` `689340e`, `root` `af2bb23`, `4` core apps, OSS #15)**: `+20` ES/PT (`164` 8-lang), `4` core bridges, `vanilla-color-jnd` | `144` 8-lang, `0/4` bridges | Core → lab CTR, ES/PT RPM | **`12-19`** / **`12-26..01-09`** |
| 2026-12-13 | **Waves P11–P36 (`portal` `7db5e8d` `v57`, `root` `394dfaa` `v22`, `36+31` child pushes)**: `225/225` Labs & `211/213` FAQ blogs, `481` portal PWA/RSS/skip-links, `16` MBTI bridges, `27` apps `1200x630` | `18` `512px` apps, `481` gaps | Discover CTR, `523` idx | **`2026-12-20`** / **`12-27..01-10`** |
| 2026-12-15..16 | **Waves G1–G13 (`portal` `7812fc1` `v71`, `root` `1b89baa` `v33`, `50` apps synced)**: `+51` GA4 blogs (`213→295`), `17` new interactive calculators (`284` tools), `+18` Tier-1 guides, `50/50` `viral-challenge-bar.js` (hash-safe), `#calculators-2027-spotlight` + `#featured-2027-tools`, 4 flagship app result bridges + inline blog bridges | `213` blogs, `0/50` viral bar | `624`-URL idx, Pages/sess, Tier-1 RPM | **`2026-12-23`** / **`12-30..01-13`** |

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

- **2026-12-10..12 P0–P10 (`portal` `689340e`, `root` `af2bb23`, `23+4` apps, OSS #14–15)**: `verify-kpop-position`, `verify:blog-monetization` `63/63`, `verify:wellness-tools` `84/84`, `verify-future-self-funnel` `15/15`, live `14/14`. Gates: `12-18..19` / `12-25..01-09`.
- **2026-12-15..16 Waves G1–G13 (`portal` `7812fc1`, `root` `1b89baa`, `50` apps synced)**: All **14** active release suites PASS: `verify:blog-monetization` **`94/94`** (`295` blogs, `295` curated/quick-checks/preconnect, `278` sticky, `49` apps, `50/50` viral bar), `verify:wellness-tools` **`94/94`**, `verify:indexing-inventory` `624`/`621`/`0`, `verify:adsense-contract` `11/11`, `verify:i18n-contracts` `14/14`, `verify:root` `24/24`+`14/14`, `verify:future-self-funnel` `17/17`, `verify:stress-plan`, `verify:kpop-position` `10/10`, `verify:stress-response` `20/20`, `verify-seollal-retirement` `12/12`, `verify-emotion-regulation-planner`, `verify-palworld-server-console`, Pages `built`, GSC `624` (`0` err), IndexNow `112` HTTP `200`. Gates: **2026-12-23** / **2026-12-30..01-13**.
