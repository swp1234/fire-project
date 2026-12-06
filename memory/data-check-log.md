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
| 2026-11-12..19 | Foundation (`92ac7ff`..`d032e9b`): `127.0.0.1` AdSense block, SG WAF, `ad-loader.js` spam guard, 1,080 blogs curated/sticky/preconnect, 29 apps `#nextStepCard` | `7d $0.22`, `127.0.0.1 4,191 PV`, SG `4,053 PV` | Zero `127.0.0.1` PV (verified 0), SG `-76%`, sticky/curated telemetry | `2026-11-26` (done) / `2026-12-17` (SEO) |
| 2026-11-21..25 | Waves 1–60 (`5cc3dd3`..`11c2384`): 71 glob leaks fixed, 80-Tool Lab (`CATALOG=122`), `1,197+` blogs, `#labSearch`, Calm Pacer, 100% `x-default`, 38-app `?lang=` sync | `11-14..20`: `$0.40`, `curated_view=4` | `curated_resource_view` (167/7d), `content_sticky_cta_view` (403/7d), Bing clicks | `2026-12-02` (done) / `2026-12-23` (SEO) |
| 2026-11-28 | Waves 61–84 + Figma Midnight Slate UI (`150258a`, `c3711e2`, +13 apps): 170-Tool Lab (`CATALOG=212`), `1,570` blogs, DEV.to+Disquiet | `11-21..27`: `$0.41/7d`, sticky `217`, curated `54` | **Matured `2026-12-05`**: `$0.45/7d` (`+10%`), sticky `403` (`+86%`), curated `167` (`+209%`), Bing `50` sess (`80%` eng); **GSC `1` indexed → freeze bulk blog waves!** | `2026-12-05` (reviewed) / `2026-12-26` (SEO) |
| 2026-11-30 | Waves 85–88 (`bd4ebb6`, `d9bef76`, `635cfcc`): 190-Tool Lab (`year2027` + `impulse`), +95 5-lang guides (`1,665` blogs), DEV.to+Disquiet+Gist | `11-22..29`: Bing `49`, ChatGPT `5`, Google `3` | `utm_campaign=trends_2026_2027`, `wellness_lab_mood_chip`, Bing/Naver/Google index lift | `2026-12-07` (funnel) / `2026-12-28` (SEO) |
| 2026-12-03 | Waves 89–95 (`63534ea`, `d8b652a`): **200-Lab Milestone** (17 `?mood=impulse`, 17 SVG cooldowns, 30/30 flagship 6-lang), +79 6-lang guides (`1,744` blogs), DEV.to (`...-bm7` → `28` PV / `2` sess!) + Disquiet (`6vC22a`) | `11-26..12-02`: `$0.52/7d`, FR `$7.43`, Bing `46` | `impulse_cooldown_start/complete`, `utm_campaign=milestone_200_impulse`, Tier-1 RPM | `2026-12-10` (funnel) / `2026-12-31` (SEO) |
| 2026-12-04 | Waves 96–98 (`a6d4f96`, `cdf8e49`): **210-Lab Milestone** (27 impulse/SVG cooldowns, `CATALOG=252`), +60 6-lang guides (`1,804` blogs), 15s Instant Triage, Quick-Check `role="checkbox"`, 8 top GA4 & ZH-funnel labs native 6-lang + `grounding-exercise` 50px overflow fix | `11-20..12-03` GA4: `grounding-exercise` 32 PV, `zh/avoidant-attachment` 27 PV | `wellness_instant_triage_click`, `blog_quick_check_interact`, FR/DE/ZH eng & RPM | `2026-12-11` (funnel) / `2027-01-01` (SEO) |
| 2026-12-05 | Dual Track + GEO/RSS/6-Lang/OSS (`portal` `19f32dd`→`6b6c241`, `root` `536e00f`→`cfeba3f`): SW `v9`/`v22`, sitemaps `2,389→518`, `213/213` quick-checks & `x-default`, **7 RSS feeds**, `#bmNextGuides`, **20x 6-lang labs**, **101/213 `.bm-key-takeaways`**, `12+7` `FAQPage`, `#bmShareBar`, `#labShareBtn`, `robots.txt`/`llms*.txt`, +MIT OSS #2–4 & 2 Gists | `11-28..12-04`: `$0.45/7d`, GSC `1` indexed (`/`), Bing `50` sess (`80%`), ChatGPT `6` | Wait >=7d for `blog_share_click`, `blog_related_guide_click`, `wellness_lab_share_click`, RSS/OSS referrals; wait **14–28d (`12-19..01-02`)** for Google `518`-URL re-indexing | `2026-12-12` (funnel) / `2026-12-19` (SEO) |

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

- **2026-12-06 Wave 3 baseline (`portal` `019afae`, `root-domain` `be63540`, `29` active apps pushed -> `49/49` 100% active GEO)**: Release harness `19/19` (`69/69` wellness-tools + `47/47` blog-monetization + `14/14` root mutations, `220+` portal tools `0 [WARN]`, `24x` Wave 3 6-lang `96/96` E2E (`163/220` total), `verify:indexing-inventory`, `trust-audit`, `funnel-bridge` clean); MIT OSS #9 (`vanilla-share-copy-toast`) + Gist `8432bd96` live (`200`). AdSense CLI OAuth verified (`keepalive` ok).
- **2026-12-07 Wave 4 baseline (`portal` `2b4dbf7`, `root-domain` `a04b32b`)**: `100%` curated blog Answer-First GEO (`213/213` `bm-key-takeaways`, `47/47` `verify:blog-monetization`), `30x` Wave 4 EN/KO Wellness Labs upgraded to native 6-lang (`120/120` `390x844` E2E PASS; `70/70` `verify:wellness-tools`), `verify:root` `24/24` + `14/14`, release harness `19/19`, MIT OSS #10 (`swp1234/vanilla-kbd-search-filter` `4/4` tests, Pages `built`) + Gist `a11e1ea3`. Maturation gates: **2026-12-14** (UX/funnel) / **2026-12-21..01-04** (SEO).
