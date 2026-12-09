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
| 2026-11-12..28 | Foundation + Waves 1–84 (`92ac7ff`..`c3711e2`): `127.0.0.1`/SG WAF/spam guard, `1,570` blogs, `170` labs, Figma Slate UI | `7d $0.22` | `$0.45/7d`, sticky `403`, curated `167`, Bing `50` sess (`80%`), GSC `1` idx → freeze clones | Reviewed `12-05` |
| 2026-11-30..12-04 | Waves 85–98 (`bd4ebb6`..`a6d4f96`): `210` Labs (`year2027`+`impulse`), 15s triage, 6-lang flagships, DEV.to+Disquiet | `$0.52/7d`, Bing `46` | `impulse_cooldown_*`, `wellness_instant_triage_click`, FR/DE/ZH engagement & RPM | `12-11` / `01-01` |
| 2026-12-05..07 | Dual Track + Waves 1–5 (`portal` `19f32dd`..`c7bea4f`, `root` `536e00f`..`1fc25ff`): Sitemaps `2,389→518`, 7 RSS, `213/213` Answer-First GEO, `207/207` standard labs 6-lang, MIT OSS #2–10 | `$0.45/7d`, GSC `1` idx | `blog_share_click`, `blog_related_guide_click`, RSS/OSS referrals, `518`-URL re-indexing | `12-14` / `12-21..01-04` |
| 2026-12-08 | **GSC Indexing Hygiene, TokenLedger v10.1 & 220/220 6-Lang (`tokenledger` `8c5f540`/`894b98d7`, `portal` `6ddf082`, `root` `b5de63a`, 7 apps)**: TL clean URLs + `404.html`; `1,791` uncurated blogs `noindex`, `blog/{lang}` rm, 13 hubs & catalog pruned, `1,278` hreflang + `281` `<a>` fixed, 7 `sameAs` fixed; `ad-loader.js` `direct_tools_bounce_guard` + `serpcraft`/`scriblihelp`; `CUSTOM_13_LABS` fixed (`dopamine` ref bug, `burnout` 390px overflow, `de/fr/ja`) → `220/220` 6-lang; OSS #11–12 + Gists | GSC DopaBrain `1` idx/`2.09천` unidx; TL `3` idx/`8` unidx | GSC Validate Fix drops (`Crawled not indexed`, `soft-404`, `Alternate`), Direct bounce eng vs `$0.36` CN RPM, `220/220` FR/DE/JA lab conversion | **`2026-12-15`** (UX/bounce) / **`2026-12-22..01-05`** (SEO) |
| 2026-12-08 | **Wave 6 Global 8-Lang (`+es/+pt`), 220/220 Story Cards & Blog/RSS Refresh (`portal` `e58729b`, `root` `835e73f`, `iq-test` `292b668`, `attachment-style` `295118e`, `animal-personality` `b0817f1`, `seollal-greetings` `735cab3`, `sw v29`/`v16`)**: `emotion-regulation-planner` Story Card (`220/220`); `seollal-greetings` preconnect (`47/47`); `iq-test`/`attachment-style`/`animal-personality` Story Cards + curated `dopabrain-20` + Wellness bridges; 11 expiring blogs refreshed (`2026-12-08`) + 7 RSS; Top 24 Labs native `+es/+pt` (`48/48` 390x844); OSS #11–12 GH Pages demos (`12/12`) | `220/220` 6-lang + ES/PT stubs; 11 blogs nearing >90d | LATAM/ES/PT engagement & RPM, flagship Story Card shares, refreshed blog crawl rate | **`2026-12-15`** / **`2026-12-22..01-05`** |
| 2026-12-09 | **Wave 7 Flagships, 63 Blog Leak Fixes & 20 ES/PT Labs (`hsp-test` `fe68f1e`, `stress-type` `5d16e92`, `biorhythm` `a1d104c`, `portal` `6f5520b`, `root` `177161a`, `sw v30`/`v17`)**: Rewired `63` ad-suspended blog CTAs (`58` unpinned + `5` `/eq-test/`) → active Auto Ads; upgraded `hsp-test/reset.html` (PNG + 3 labs), `stress-type/` (static canonical fix, `zone_count` privacy fix, PNG), `biorhythm/` (12-lang Cycle Matrix + 3 labs); enriched 12 DE/ZH/JA/KO blogs + RSS; 20 Wave 7 Labs `+es/+pt` (`40/40` 390×844) | `12-08` `$0.17` (`$0.96` RPM, CN `$0.12`, KR `$2.26`, CO `$1.84`) | Stress/HSP/Biorhythm PNG shares & Wellness bridge clicks, LATAM ES/PT dwell & RPM on Wave 7 labs | **`2026-12-16`** / **`2026-12-23..01-06`** |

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

- **2026-12-07 Wave 4–5 (`portal` `2b4dbf7`..`c7bea4f`, `root` `a04b32b`..`1fc25ff`)**: `213/213` Answer-First GEO (`verify:blog-monetization` `47/47`), `207/207` standard labs 6-lang (`verify:wellness-tools` `71/71`, `0 [WARN]`), MIT OSS #10 + Gist `a11e1ea3`.
- **2026-12-08 Wave 6 (`portal` `e58729b`, `root` `835e73f`, `tokenledger` `8c5f540`)**: `verify:blog-monetization` `54/54`, `verify:wellness-tools` `76/76`, `verify:indexing-inventory` (`516`/0), `verify:adsense-contract` `11/11`, `verify:portal-auto-ads-only` `9/9`, `19/19` harness PASS.
- **2026-12-09 Wave 7 (`portal` `6f5520b`, `root` `177161a`, `hsp-test` `fe68f1e`, `stress-type` `5d16e92`, `biorhythm` `a1d104c`)**: `verify:blog-monetization` `55/55` (`+eq-test`), `verify:wellness-tools` `77/77` (`WAVE7_ES_PT_20_SLUGS`), `verify:sensory-reset`, `verify:hsp-reset-funnel`, `verify:i18n-contracts` `14/14`, `verify:root`+`mutations` `14/14`, `verify:indexing-inventory` (`516`/0), `verify:adsense-contract` `11/11`, `verify:portal-auto-ads-only` `9/9`, `verify:restricted-ads`, `verify:docs`, `verify:tracked-secrets`, `skill:trust-audit --force`, `skill:funnel-bridge`, `19/19` `harness:release`, live `6/6` `200`, IndexNow `200`, GSC `518`. Gates: **2026-12-16** / **2026-12-23..01-06**.
