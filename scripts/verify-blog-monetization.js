#!/usr/bin/env node
/**
 * Static & mutation-tested contract verifier for:
 * 1. Shared portal blog monetization engine (blog-monetization.css/js)
 * 2. Managed ad-loader.js spam-referrer & localhost RPM shield
 * 3. Portfolio-wide blog curated-resources + sticky CTA coverage & affiliate compliance
 * 4. Zero GA4 gtag() initialization blackouts across sitemap blogs & active monetized apps
 * 5. Smart 404 organic/AI recovery & >=44px touch compliance (root-domain/404.html)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PROJECTS_DIR = path.join(ROOT, 'projects');
const PORTAL_DIR = path.join(PROJECTS_DIR, 'portal');
const SUSPENDED_SLUGS = [
  'dark-core', 'daily-tarot', 'numerology', 'flappy-bird',
  'brick-breaker', 'snake-game', 'maze-runner', 'zigzag-runner',
  'stack-tower', 'number-puzzle', 'word-guess', 'emoji-merge',
  'sky-runner', 'pong-game', 'idle-clicker', 'color-memory',
  'road-shooter', 'zodiac-match', 'mbti-coffee', 'mbti-career',
  'word-scramble', 'red-flag', 'luck-meter', 'sleep-animal',
  'rizz-score', 'delulu-test', 'brainrot-quiz', 'shadow-work',
  'past-life',
];
const AD_SUSPENDED_CTA_SLUGS = [
  'burnout-test', 'anxiety-type', 'overthinker-test', 'dopamine-type', 'eq-test',
  'brain-type', 'emotional-age', 'pomodoro-timer', 'mental-age', 'reaction-test',
  'typing-speed', 'color-memory', 'memory-card', 'habit-tracker', 'stress-response',
  'trauma-response', 'color-personality', 'ai-personality', 'emotion-temp', 'emotion-iceberg',
  'dream-fortune', 'mbti-love', 'mbti-city', 'mbti-coffee', 'mbti-tips', 'work-style',
];

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function loadFixture() {
  const sm = fs.readFileSync(path.join(PORTAL_DIR, 'blog', 'sitemap.xml'), 'utf8');
  const blogUrls = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const blogs = {};
  for (const u of blogUrls) {
    const rel = u.replace('https://dopabrain.com/portal/blog/', '');
    const fp = path.join(PORTAL_DIR, 'blog', rel);
    if (fs.existsSync(fp)) blogs[rel] = fs.readFileSync(fp, 'utf8');
  }

  const activeApps = {};
  const activeSws = {};
  const swExempt = new Set([...SUSPENDED_SLUGS, 'root-domain', 'portal', 'fortune-cookie', 'sebatdon-calc', 'seollal-greetings', 'valentine']);
  for (const d of fs.readdirSync(PROJECTS_DIR).sort()) {
    const idx = path.join(PROJECTS_DIR, d, 'index.html');
    if (!fs.existsSync(idx)) continue;
    const html = fs.readFileSync(idx, 'utf8');
    if (/suspended-invalid-traffic|data-product-status="retired-/i.test(html)) continue;
    if (/noindex,\s*follow/i.test(html) && html.length < 3000) continue;
    activeApps[d] = html;
    if (!swExempt.has(d)) {
      const swp = path.join(PROJECTS_DIR, d, 'sw.js');
      if (fs.existsSync(swp)) activeSws[d] = fs.readFileSync(swp, 'utf8');
    }
  }

  const blogHubs = {};
  for (const loc of ['en', 'ko', 'zh', 'ja', 'es', 'pt', 'de', 'fr', 'id', 'tr', 'hi', 'ru']) {
    const hp = path.join(PORTAL_DIR, 'blog', loc, 'index.html');
    if (fs.existsSync(hp)) blogHubs[loc] = fs.readFileSync(hp, 'utf8');
  }

  const mbtiPages = {};
  const mbtiDir = path.join(PORTAL_DIR, 'mbti');
  for (const fn of fs.readdirSync(mbtiDir).sort()) {
    if (!fn.endsWith('.html') || fn === 'index.html') continue;
    mbtiPages[fn] = fs.readFileSync(path.join(mbtiDir, fn), 'utf8');
  }

  const noindexBlogSet = new Set();
  const blogRootDir = path.join(PORTAL_DIR, 'blog');
  const collectNoindex = (dirPath, prefix) => {
    for (const fn of fs.readdirSync(dirPath)) {
      if (!fn.endsWith('.html') || fn === 'index.html' || fn === '_template.html') continue;
      const fp = path.join(dirPath, fn);
      if (!fs.statSync(fp).isFile()) continue;
      const raw = fs.readFileSync(fp, 'utf8');
      if (/<meta[^>]*\bname\s*=\s*["']robots["'][^>]*noindex/i.test(raw) ||
          /<meta[^>]*noindex[^>]*\bname\s*=\s*["']robots["']/i.test(raw) ||
          /http-equiv\s*=\s*["']refresh["']/i.test(raw)) {
        noindexBlogSet.add(`/portal/blog/${prefix}${fn}`);
      }
    }
  };
  collectNoindex(blogRootDir, '');
  for (const loc of ['ko', 'en', 'zh', 'hi', 'ru', 'ja', 'es', 'pt', 'id', 'tr', 'de', 'fr']) {
    const locDir = path.join(blogRootDir, loc);
    if (fs.existsSync(locDir)) collectNoindex(locDir, `${loc}/`);
  }

  const rssFeeds = {};
  for (const rel of ['feed.xml', 'en/feed.xml', 'ko/feed.xml', 'ja/feed.xml', 'zh/feed.xml', 'de/feed.xml', 'fr/feed.xml']) {
    const fp = path.join(PORTAL_DIR, 'blog', rel);
    if (fs.existsSync(fp)) rssFeeds[rel] = fs.readFileSync(fp, 'utf8');
  }

  const coreGeoSlugs = [
    'stress-check', 'hsp-test', 'future-self', 'iq-test', 'color-blindness', 'white-noise', 'kpop-position',
    'animal-personality', 'attachment-style', 'blood-type', 'brain-type', 'burnout-test',
    'dream-fortune', 'emotion-iceberg', 'mbti-love', 'mental-age', 'emotional-age',
    'dark-core', 'red-green-flag', 'soul-age', 'toxic-trait', 'love-language',
    'detox-timer', 'daily-tarot', 'puzzle-2048',
  ];
  const coreGeoApps = {};
  for (const slug of coreGeoSlugs) {
    const idx = path.join(PROJECTS_DIR, slug, 'index.html');
    if (fs.existsSync(idx)) coreGeoApps[slug] = fs.readFileSync(idx, 'utf8');
  }

  const portalRawAdsenseFiles = [];
  function scanPortalHtml(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        if (ent.name === '.git' || ent.name === 'node_modules') continue;
        scanPortalHtml(full);
      } else if (ent.name.endsWith('.html')) {
        const s = fs.readFileSync(full, 'utf8');
        if (/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js/i.test(s)) {
          portalRawAdsenseFiles.push(path.relative(PORTAL_DIR, full).replace(/\\/g, '/'));
        }
      }
    }
  }
  scanPortalHtml(PORTAL_DIR);

  return {
    bmCss: fs.readFileSync(path.join(PORTAL_DIR, 'css', 'blog-monetization.css'), 'utf8'),
    bmJs: fs.readFileSync(path.join(PORTAL_DIR, 'js', 'blog-monetization.js'), 'utf8'),
    guidesIndexRaw: fs.existsSync(path.join(PORTAL_DIR, 'js', 'focused-guides-index.json'))
      ? fs.readFileSync(path.join(PORTAL_DIR, 'js', 'focused-guides-index.json'), 'utf8')
      : '',
    rssFeeds,
    adLoader: fs.readFileSync(path.join(PORTAL_DIR, 'js', 'ad-loader.js'), 'utf8'),
    crossPromoJs: fs.readFileSync(path.join(PORTAL_DIR, 'js', 'cross-promo.js'), 'utf8'),
    appDataJs: fs.readFileSync(path.join(PORTAL_DIR, 'js', 'app-data.js'), 'utf8'),
    personalizeJs: fs.readFileSync(path.join(PORTAL_DIR, 'js', 'personalize.js'), 'utf8'),
    rootSw: fs.readFileSync(path.join(PROJECTS_DIR, 'root-domain', 'sw.js'), 'utf8'),
    portalSw: fs.readFileSync(path.join(PORTAL_DIR, 'sw.js'), 'utf8'),
    portalIndex: fs.readFileSync(path.join(PORTAL_DIR, 'index.html'), 'utf8'),
    portalGamesHub: fs.readFileSync(path.join(PORTAL_DIR, 'games', 'index.html'), 'utf8'),
    portalTestsHub: fs.readFileSync(path.join(PORTAL_DIR, 'tests', 'index.html'), 'utf8'),
    portalMbtiHub: fs.readFileSync(path.join(PORTAL_DIR, 'mbti', 'index.html'), 'utf8'),
    portalI18nJs: fs.readFileSync(path.join(PORTAL_DIR, 'js', 'i18n.js'), 'utf8'),
    portalToolsIndex: fs.readFileSync(path.join(PORTAL_DIR, 'tools', 'index.html'), 'utf8'),
    rootIndex: fs.readFileSync(path.join(PROJECTS_DIR, 'root-domain', 'index.html'), 'utf8'),
    robotsTxt: fs.readFileSync(path.join(PROJECTS_DIR, 'root-domain', 'robots.txt'), 'utf8'),
    page404: fs.readFileSync(path.join(PROJECTS_DIR, 'root-domain', '404.html'), 'utf8'),
    llmsTxt: fs.readFileSync(path.join(PROJECTS_DIR, 'root-domain', 'llms.txt'), 'utf8'),
    llmsFullTxt: fs.readFileSync(path.join(PROJECTS_DIR, 'root-domain', 'llms-full.txt'), 'utf8'),
    blogs,
    blogHubs,
    mbtiPages,
    mbtiEnhancerJs: fs.readFileSync(path.join(PORTAL_DIR, 'mbti', 'type-page-enhancer.js'), 'utf8'),
    noindexBlogSet,
    hasStrayLangDir: fs.existsSync(path.join(PORTAL_DIR, 'blog', '{lang}')),
    rootBlogHub: fs.readFileSync(path.join(PORTAL_DIR, 'blog', 'index.html'), 'utf8'),
    blogCatalogJs: fs.readFileSync(path.join(PORTAL_DIR, 'blog', 'blog-catalog-data.js'), 'utf8'),
    activeApps,
    activeSws,
    coreGeoApps,
    portalRawAdsenseFiles,
    hasPortalPngLogo: fs.existsSync(path.join(PORTAL_DIR, 'icon-512.png')),
    portalSitemap: fs.readFileSync(path.join(PORTAL_DIR, 'sitemap.xml'), 'utf8'),
    seasonalTools: Object.fromEntries(
      [
        '2026-emotional-wrapped.html',
        '2027-word-of-the-year-finder.html',
        'holiday-gathering-stress-shield.html',
        '2027-life-balance-wheel.html',
        '2027-habit-streak-calculator.html',
        'social-media-screen-time-cost-calculator.html',
        'sleep-debt-recovery-calculator.html',
        'deep-work-focus-capacity-calculator.html',
        'workplace-burnout-recovery-timeline.html',
        'dopamine-menu-builder.html',
        'imposter-comparison-detox-calculator.html',
        'nervous-system-reset-timer-planner.html',
        'night-overthinking-brain-dump-calculator.html',
        'impulse-purchase-hours-worked-calculator.html',
        'meeting-fatigue-calendar-audit.html',
        'caffeine-half-life-sleep-cutoff-calculator.html',
        'weekly-energy-audit-battery-planner.html',
      ].map((fn) => [fn, fs.readFileSync(path.join(PORTAL_DIR, 'tools', fn), 'utf8')])
    ),
    viralChallengeJs: fs.existsSync(path.join(PORTAL_DIR, 'js', 'viral-challenge-bar.js'))
      ? fs.readFileSync(path.join(PORTAL_DIR, 'js', 'viral-challenge-bar.js'), 'utf8')
      : '',
    rootAliases: Object.fromEntries(
      ['contact', 'contact-us', 'about-us', 'help', 'impressum', 'imprint', 'legal', 'attachment-style-test', 'stress-level-check'].map((a) => {
        const fp = path.join(PROJECTS_DIR, 'root-domain', a, 'index.html');
        return [a, fs.existsSync(fp) ? fs.readFileSync(fp, 'utf8') : ''];
      })
    ),
  };
}

function checkLlmsUrls(text, label) {
  const urls = [...new Set([...String(text || '').matchAll(/https:\/\/dopabrain\.com(\/[^\s\)\],"'`]*)/g)].map((m) => m[1]))];
  const broken = [];
  for (const u of urls) {
    const clean = u.split('?')[0].split('#')[0];
    const parts = clean.replace(/^\//, '').split('/').filter(Boolean);
    let fp = null;
    if (clean === '/' || clean === '/llms.txt' || clean === '/llms-full.txt') {
      fp = path.join(PROJECTS_DIR, 'root-domain', clean === '/' ? 'index.html' : parts[0]);
    } else if (parts[0] === 'portal') {
      const p1 = path.join(PORTAL_DIR, ...parts.slice(1));
      fp = fs.existsSync(p1) && fs.statSync(p1).isFile() ? p1 : path.join(p1, 'index.html');
    } else {
      const p1 = path.join(PROJECTS_DIR, ...parts);
      fp = fs.existsSync(p1) && fs.statSync(p1).isFile() ? p1 : path.join(p1, 'index.html');
    }
    if (!fs.existsSync(fp)) broken.push(u);
  }
  assert(broken.length === 0, `${label} contains broken 404 link(s): ${broken.join(', ')}`);
}

function verifySource(fx) {
  // 1. Shared CSS & JS contracts
  assert(/\.curated-resources-card\b/.test(fx.bmCss) && /\.revenue-sticky-cta-wrap\b/.test(fx.bmCss), 'blog-monetization.css missing core selectors');
  assert(/min-height:\s*44px/.test(fx.bmCss) && /min-width:\s*44px/.test(fx.bmCss), 'blog-monetization.css missing 44px touch target floor');
  assert(/content_sticky_cta_view/.test(fx.bmJs) && /curated_resource_click/.test(fx.bmJs) && /blog_tool_bridge_click/.test(fx.bmJs), 'blog-monetization.js missing required telemetry events');
  assert(/IntersectionObserver/.test(fx.bmJs) && /threshold:\s*0\.5/.test(fx.bmJs), 'blog-monetization.js missing 50%-visibility observer');
  assert(/CURATED_I18N/.test(fx.bmJs) && /localizeCuratedCard/.test(fx.bmJs), 'blog-monetization.js missing 12-locale curated affiliate localizer');
  assert(/NEXT_CHAIN_I18N/.test(fx.bmJs) && /wellness_tool_chain_click/.test(fx.bmJs), 'blog-monetization.js missing 12-locale next-lab discovery chain');
  assert(/MID_JUMP_I18N/.test(fx.bmJs) && /blog_mid_tool_cta_view/.test(fx.bmJs) && /blog_mid_tool_cta_click/.test(fx.bmJs), 'blog-monetization.js missing early-scroll mid-article tool jump strip');
  assert(/SHARE_BAR_I18N/.test(fx.bmJs) && /function\s+initShareBar\b/.test(fx.bmJs) && /blog_share_click/.test(fx.bmJs), 'blog-monetization.js missing 12-locale viral share strip');
  assert(/NEXT_GUIDES_I18N/.test(fx.bmJs) && /function\s+initNextGuides\b/.test(fx.bmJs) && /blog_related_guide_click/.test(fx.bmJs), 'blog-monetization.js missing same-language related guides engine');
  assert(/BRIDGE_APP_I18N/.test(fx.bmJs) && /syncBridgeLocale/.test(fx.bmJs), 'blog-monetization.js missing 12-locale standalone app bridge lang sync');
  assert(/TOOL_CHROME_I18N/.test(fx.bmJs) && /wellness-lab-leads\.json/.test(fx.bmJs), 'blog-monetization.js missing 12-locale tool chrome & lazy heroLead localizer');
  assert(/data-tool-slug/.test(fx.bmJs), 'blog-monetization.js missing exact per-tool bridge slug attribution');
  assert(/#bmReadProgress/.test(fx.bmCss) && /\.bm-toc\b/.test(fx.bmCss), 'blog-monetization.css missing #bmReadProgress or .bm-toc styles');
  assert(/TOC_I18N/.test(fx.bmJs) && /bmReadProgress/.test(fx.bmJs) && /bmToc/.test(fx.bmJs) && /blog_toc_jump/.test(fx.bmJs), 'blog-monetization.js missing reading progress bar or 12-locale TOC');
  assert(/BRIDGE_TRIAGE_I18N/.test(fx.bmJs) && /blog_bridge_triage_select/.test(fx.bmJs), 'blog-monetization.js missing 1-tap bridge triage CRO selector');
  assert(/share_method:\s*['"]whatsapp['"]/.test(fx.bmJs) && /share_method:\s*['"]threads['"]/.test(fx.bmJs), 'blog-monetization.js missing WhatsApp/Threads viral share buttons');
  assert(
    fx.viralChallengeJs &&
      /viral_challenge_inbound_view/.test(fx.viralChallengeJs) &&
      /viral_challenge_copy/.test(fx.viralChallengeJs) &&
      !/page_engage|ad_impression/i.test(fx.viralChallengeJs),
    'viral-challenge-bar.js missing 12-locale friend challenge contract or contains synthetic telemetry'
  );
  for (const [fn, toolHtml] of Object.entries(fx.seasonalTools || {})) {
    assert(
      fx.portalSitemap.includes(`/portal/tools/${fn}`) &&
        fx.portalToolsIndex.includes(`/portal/tools/${fn}`) &&
        toolHtml.includes('/portal/js/viral-challenge-bar.js') &&
        toolHtml.includes('id="storyCardBtn"'),
      `Seasonal tool ${fn} missing sitemap/hub registration, viral-challenge-bar.js, or #storyCardBtn`
    );
  }
  const viralApps = [
    ...new Set([
      ...Object.keys(fx.activeApps || {}).filter((s) => s !== 'portal' && s !== 'root-domain'),
      'brain-type', 'mbti-love', 'emotion-iceberg',
    ]),
  ];
  for (const slug of viralApps) {
    const appHtml = (fx.activeApps && fx.activeApps[slug]) || (fx.coreGeoApps && fx.coreGeoApps[slug]) || '';
    assert(appHtml.includes('/portal/js/viral-challenge-bar.js'), `Viral-loop standalone app ${slug} missing /portal/js/viral-challenge-bar.js`);
  }
  assert(!/page_engage|ad_impression/i.test(fx.bmJs), 'blog-monetization.js contains forbidden synthetic telemetry');

  // 2. Managed ad-loader.js RPM shield & Service Worker fetch guards
  assert(fx.adLoader.includes("CLIENT_ID = 'ca-pub-3600813755953882'"), 'ad-loader.js client ID drifted');
  assert(/function\s+isLocalOrPreviewHost\b/.test(fx.adLoader), 'ad-loader.js missing localhost guard');
  assert(/function\s+isAutomatedBrowser\b/.test(fx.adLoader) && /automated_browser_guard/.test(fx.adLoader), 'ad-loader.js missing automated browser guard');
  assert(/function\s+isSpamReferrer\b/.test(fx.adLoader) && /aocr\.org/.test(fx.adLoader) && /serpcraft\.online/.test(fx.adLoader) && /scriblihelp\.com/.test(fx.adLoader), 'ad-loader.js missing spam referrer guard');
  assert(/function\s+isScanRisk\b/.test(fx.adLoader), 'ad-loader.js missing SG scan risk guard');
  assert(/function\s+isDirectBlogBounceRisk\b/.test(fx.adLoader) && /DIRECT_BLOG_DELAY_MS/.test(fx.adLoader), 'ad-loader.js missing direct-blog bounce guard');
  assert(/function\s+isDirectToolsBounceRisk\b/.test(fx.adLoader) && /DIRECT_TOOLS_DELAY_MS/.test(fx.adLoader), 'ad-loader.js missing direct-tools bounce guard');
  assert(/function\s+isDirectAppBounceRisk\b/.test(fx.adLoader) && /DIRECT_DESKTOP_DELAY_MS/.test(fx.adLoader), 'ad-loader.js missing universal direct bounce guard');
  assert(!fx.hasStrayLangDir, 'Stray projects/portal/blog/{lang} directory exists');
  assert(/method\s*!==\s*['"]GET['"]/.test(fx.rootSw) && /origin\s*!==\s*self\.location\.origin/.test(fx.rootSw) && /\.ok\b/.test(fx.rootSw), 'root-domain/sw.js missing GET, same-origin, or response.ok cache guard');
  assert(/method\s*!==\s*['"]GET['"]/.test(fx.portalSw) && /origin\s*===\s*self\.location\.origin/.test(fx.portalSw) && /\.ok\b/.test(fx.portalSw), 'portal/sw.js missing GET, same-origin, or response.ok cache guard');

  // 3. Portfolio-wide blog monetization & GA4 integrity
  let curatedCount = 0;
  let stickyCount = 0;
  let quickCheckCount = 0;
  let keyTakeawaysCount = 0;
  let preconnectCount = 0;
  let missingBlogGtag = [];
  let missingMaxImg = [];
  let curatedSvgMeta = [];
  let brokenOgImg = [];
  let brokenToolBridge = [];
  let missingXDefault = [];
  let hreflangToNoindex = [];
  let anchorToNoindex = [];
  let rawAdsenseBlogs = [];
  let bodySuspendedLinks = [];
  const noindexSet = fx.noindexBlogSet || new Set();
  for (const [rel, html] of Object.entries(fx.blogs)) {
    if (/<script\b[^>]*\bsrc\s*=\s*["'][^"']*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js/i.test(html)) {
      rawAdsenseBlogs.push(rel);
    }
    if (!/hreflang=["']x-default["']/i.test(html)) {
      missingXDefault.push(rel);
    }
    for (const hm of html.matchAll(/<link\b[^>]*rel=["']alternate["'][^>]*href=["']https:\/\/dopabrain\.com(\/portal\/blog\/[^"'#?]+\.html)["'][^>]*>/gi)) {
      const target = hm[1];
      if (!target.endsWith('/index.html') && noindexSet.has(target)) {
        hreflangToNoindex.push(`${rel} -> ${target}`);
      }
    }
    for (const am of html.matchAll(/<a\b[^>]*href=["'](?:https:\/\/dopabrain\.com)?(\/portal\/blog\/[^"'#?]+\.html)["'][^>]*>/gi)) {
      const target = am[1];
      if (!target.endsWith('/index.html') && noindexSet.has(target)) {
        anchorToNoindex.push(`${rel} -> ${target}`);
      }
    }
    if (!/function\s+gtag\s*\(/i.test(html) || !/G-J8GSWM40TV/.test(html)) {
      missingBlogGtag.push(rel);
    }
    if (!/max-image-preview:\s*large/i.test(html) && !/noindex/i.test(html)) {
      missingMaxImg.push(rel);
    }
    if (/rel="preconnect"[^>]*googlesyndication/i.test(html)) {
      preconnectCount++;
    }
    if (html.includes('bm-key-takeaways')) {
      keyTakeawaysCount++;
    }
    if (/<\/section>\s*<a\b[^>]*class="bm-(?:tool-bridge-cta|tb-cta)"/i.test(html)) {
      brokenToolBridge.push(`${rel} (orphaned CTA)`);
    }
    if (/class="bm-tb-(?:cta|copy)"/i.test(html)) {
      brokenToolBridge.push(`${rel} (unstyled bm-tb-*)`);
    }
    const ogImgMatch = html.match(/property=["']og:image["'][^>]*content=["'](https:\/\/dopabrain\.com\/[^"']+)["']/i);
    if (ogImgMatch) {
      const imgRel = ogImgMatch[1].replace('https://dopabrain.com/', '').split('?')[0];
      const pDirect = path.join(PROJECTS_DIR, ...imgRel.split('/'));
      const pRoot = path.join(PROJECTS_DIR, 'root-domain', imgRel);
      if (!fs.existsSync(pDirect) && !fs.existsSync(pRoot)) {
        brokenOgImg.push(`${rel} (${ogImgMatch[1]})`);
      }
    }
    if (html.includes('data-bm-curated="1"')) {
      curatedCount++;
      assert(html.includes('tag=dopabrain-20'), `${rel}: curated card missing dopabrain-20 affiliate tag`);
      assert(/rel="[^"]*\bsponsored\b[^"]*"/i.test(html), `${rel}: curated affiliate link missing rel=sponsored`);
      if (/property=["']og:image["'][^>]*\.svg/i.test(html) || /name=["']twitter:image["'][^>]*\.svg/i.test(html)) {
        curatedSvgMeta.push(`${rel} (og/twitter)`);
      }
      const ldBlocks = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join('\n');
      if (/"image"[^}\n]*\.svg/i.test(ldBlocks)) {
        curatedSvgMeta.push(`${rel} (json-ld image)`);
      }
    }
    if (html.includes('data-bm-sticky="1"')) {
      stickyCount++;
      const m = html.match(/<a\s+class="revenue-sticky-cta"\s+href="\/([a-z0-9-]+)\//i);
      assert(m && m[1], `${rel}: sticky CTA missing internal app target`);
      assert(!SUSPENDED_SLUGS.includes(m[1]), `${rel}: sticky CTA points to suspended app /${m[1]}/`);
      assert(!AD_SUSPENDED_CTA_SLUGS.includes(m[1]), `${rel}: sticky CTA points to ad-suspended app /${m[1]}/`);
    }
    if (html.includes('data-bm-check="1"')) {
      quickCheckCount++;
      const mc = html.match(/<a\s+class="bm-qc-cta"\s+href="\/([a-z0-9-]+)\//i);
      assert(mc && mc[1], `${rel}: quick-check CTA missing internal app target`);
      assert(!SUSPENDED_SLUGS.includes(mc[1]), `${rel}: quick-check CTA points to suspended app /${mc[1]}/`);
      assert(!AD_SUSPENDED_CTA_SLUGS.includes(mc[1]), `${rel}: quick-check CTA points to ad-suspended app /${mc[1]}/`);
      assert(html.includes('role="checkbox"'), `${rel}: quick-check missing accessible checkbox role`);
    }
    if (/<a\b[^>]*\bhref=(["'])\/(?:emotional-age|eq-test|burnout-test|work-style|overthinker-test)\/[^"']*\1/i.test(html)) {
      bodySuspendedLinks.push(rel);
    }
  }
  assert(missingBlogGtag.length === 0, `Sitemap blog pages missing gtag() init: ${missingBlogGtag.slice(0, 5).join(', ')}`);
  assert(bodySuspendedLinks.length === 0, `Sitemap blog body/related links point to ad-suspended apps: ${bodySuspendedLinks.slice(0, 5).join(', ')}`);
  assert(rawAdsenseBlogs.length === 0, `Sitemap blog pages must use managed ad-loader.js instead of raw adsbygoogle.js: ${rawAdsenseBlogs.slice(0, 5).join(', ')}`);
  assert(missingMaxImg.length === 0, `Sitemap blog pages missing max-image-preview:large: ${missingMaxImg.slice(0, 5).join(', ')}`);
  assert(curatedSvgMeta.length === 0, `Monetized blog pages using SVG og/twitter/JSON-LD image: ${curatedSvgMeta.slice(0, 5).join(', ')}`);
  assert(brokenOgImg.length === 0, `Sitemap blog pages with broken 404 og:image: ${brokenOgImg.slice(0, 5).join(', ')}`);
  assert(brokenToolBridge.length === 0, `Blog tool bridges have orphaned CTA or unstyled bm-tb-* class: ${brokenToolBridge.slice(0, 5).join(', ')}`);
  assert(missingXDefault.length === 0, `Sitemap blog pages missing hreflang="x-default": ${missingXDefault.slice(0, 5).join(', ')}`);
  assert(hreflangToNoindex.length === 0, `Sitemap blog hreflang targets noindex page(s): ${hreflangToNoindex.slice(0, 5).join(', ')}`);
  assert(anchorToNoindex.length === 0, `Sitemap blog internal <a> targets noindex page(s): ${anchorToNoindex.slice(0, 5).join(', ')}`);
  const totalBlogs = Object.keys(fx.blogs).length;
  assert(totalBlogs >= 180 && totalBlogs <= 300, `Expected focused blog sitemap cohort in [180, 300], got ${totalBlogs}`);
  assert(curatedCount === totalBlogs, `Expected curated cards on 100% of sitemap blogs (${totalBlogs}), got ${curatedCount}`);
  assert(stickyCount >= totalBlogs - 35, `Expected >=${totalBlogs - 35} managed sticky CTA blog pages, got ${stickyCount}`);
  assert(quickCheckCount === totalBlogs, `Expected interactive quick-checks on 100% of focused blog cohort (${totalBlogs}), got ${quickCheckCount}`);
  assert(preconnectCount === totalBlogs, `Expected AdSense preconnect on 100% of sitemap blogs (${totalBlogs}), got ${preconnectCount}`);
  assert(keyTakeawaysCount === totalBlogs, `Expected Answer-First bm-key-takeaways on 100% of sitemap blogs (${totalBlogs}), got ${keyTakeawaysCount}`);

  // 3b. Portal/Root entity authority, OG card, RSS 2.0 syndication & AI search crawler contracts
  assert(!/property=["']og:image:type["'][^>]*image\/svg\+xml/i.test(fx.portalIndex) && /property=["']og:image:type["'][^>]*image\/png/i.test(fx.portalIndex), 'portal/index.html og:image:type must be image/png');
  assert(/github\.com\/swp1234/.test(fx.portalIndex) && !/github\.com\/dopabrain/.test(fx.portalIndex), 'portal/index.html sameAs must reference swp1234 entity URLs');
  assert(/github\.com\/swp1234/.test(fx.rootIndex) && /vanilla-calm-pacer/.test(fx.rootIndex) && /svg-impulse-cooldown/.test(fx.rootIndex), 'root-domain/index.html sameAs missing OSS authority URLs');
  assert(/User-agent:\s*OAI-SearchBot/i.test(fx.robotsTxt), 'root-domain/robots.txt missing OAI-SearchBot allowance');
  assert(/application\/rss\+xml/.test(fx.rootIndex) && /application\/rss\+xml/.test(fx.portalIndex), 'root-domain or portal index.html missing RSS auto-discovery link');
  const expectedFeeds = ['feed.xml', 'en/feed.xml', 'ko/feed.xml', 'ja/feed.xml', 'zh/feed.xml', 'de/feed.xml', 'fr/feed.xml'];
  for (const rf of expectedFeeds) {
    assert(fx.rssFeeds && fx.rssFeeds[rf] && /<rss\s+version="2\.0"/i.test(fx.rssFeeds[rf]), `Missing or invalid RSS 2.0 feed: ${rf}`);
  }
  const guidesIdx = JSON.parse(fx.guidesIndexRaw || '[]');
  assert(Array.isArray(guidesIdx) && guidesIdx.length === totalBlogs, `focused-guides-index.json must cover ${totalBlogs} blogs, got ${guidesIdx.length}`);
  const brokenIdx = guidesIdx.filter((item) => !item || !item.u || !fs.existsSync(path.join(PORTAL_DIR, 'blog', item.u)));
  assert(brokenIdx.length === 0, `focused-guides-index.json has broken path(s): ${brokenIdx.slice(0, 3).map((x) => x && x.u).join(', ')}`);

  // 4. Zero GA4 blackouts, 100% affiliate tag + rel=sponsored compliance & zero SVG OG across active monetized sub-apps
  const missingAppGtag = [];
  const missingAppSponsored = [];
  const untaggedAppAmazon = [];
  const svgOgApps = [];
  const missingAppGeo = [];
  const rawAdsenseApps = [];
  for (const [app, html] of Object.entries(fx.activeApps)) {
    if (/<script\b[^>]*\bsrc\s*=\s*["'][^"']*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js/i.test(html) || !html.includes('/portal/js/ad-loader.js')) {
      rawAdsenseApps.push(app);
    }
    if (!/function\s+gtag\s*\(/i.test(html) || !/G-J8GSWM40TV/.test(html)) {
      missingAppGtag.push(app);
    }
    const amzTags = [...html.matchAll(/<a\b[^>]*amazon\.com\/dp\/[^>]*>/gi)].map((m) => m[0]);
    if (amzTags.some((t) => !/dopabrain-20/i.test(t))) {
      untaggedAppAmazon.push(app);
    }
    if (amzTags.some((t) => !/\bsponsored\b/i.test(t))) {
      missingAppSponsored.push(app);
    }
    if (/property=["']og:image["'][^>]*\.svg/i.test(html) || /name=["']twitter:image["'][^>]*\.svg/i.test(html)) {
      svgOgApps.push(app);
    }
    if (app !== 'portal' && app !== 'root-domain') {
      const hasRss = /rel=["']alternate["'][^>]*type=["']application\/rss\+xml["']/i.test(html);
      const hasSameAs = /"sameAs"\s*:\s*\[[^\]]*https:\/\/github\.com\/swp1234/i.test(html);
      if (!hasRss || !hasSameAs) missingAppGeo.push(app);
    }
  }
  assert(missingAppGtag.length === 0, `Active monetized apps missing gtag() init: ${missingAppGtag.join(', ')}`);
  assert(untaggedAppAmazon.length === 0, `Active monetized apps with Amazon links missing dopabrain-20 tag: ${untaggedAppAmazon.join(', ')}`);
  assert(missingAppSponsored.length === 0, `Active monetized apps with Amazon links missing rel=sponsored: ${missingAppSponsored.join(', ')}`);
  assert(svgOgApps.length === 0, `Active monetized apps using SVG og:image/twitter:image: ${svgOgApps.join(', ')}`);
  assert(missingAppGeo.length === 0, `Active monetized apps missing RSS auto-discovery or Organization.sameAs: ${missingAppGeo.join(', ')}`);
  assert(rawAdsenseApps.length === 0, `Active monetized apps must use /portal/js/ad-loader.js instead of raw adsbygoogle.js: ${rawAdsenseApps.join(', ')}`);
  assert(
    Array.isArray(fx.portalRawAdsenseFiles) && fx.portalRawAdsenseFiles.length === 0,
    `Portal HTML pages must not use raw adsbygoogle.js (${(fx.portalRawAdsenseFiles || []).length}): ${(fx.portalRawAdsenseFiles || []).slice(0, 5).join(', ')}`
  );

  const unsafeActiveSw = [];
  for (const [app, sw] of Object.entries(fx.activeSws || {})) {
    const hasGet = /method\s*!==\s*['"]GET['"]/.test(sw);
    const hasOrigin = /self\.location\.origin/.test(sw);
    const hasOk = /\.ok\b/.test(sw) || /status\s*===?\s*200/.test(sw);
    if (!hasGet || !hasOrigin || !hasOk) unsafeActiveSw.push(app);
  }
  assert(unsafeActiveSw.length === 0, `Active app sw.js missing GET, same-origin, or ok guard: ${unsafeActiveSw.join(', ')}`);

  // 5. Smart 404 recovery & touch targets
  assert(/__dopabrainResolve404Candidate/.test(fx.page404), '404.html missing smart recovery resolver');
  assert(/page_not_found_recovered/.test(fx.page404), '404.html missing recovery telemetry event');
  assert(/method:\s*'HEAD'/.test(fx.page404), '404.html missing HEAD verification to prevent redirect loops');
  assert(/URLSearchParams/.test(fx.page404), '404.html missing ?lang= query priority');
  assert(/\.chip\s*\{[^}]*min-height:\s*44px/i.test(fx.page404), '404.html .chip missing 44px touch target');
  assert(/\/attachment-style-test/.test(fx.page404) && /\/stress-level-check/.test(fx.page404) && /\/privacy-policy/.test(fx.page404) && /\/impressum/.test(fx.page404), '404.html missing test/E-E-A-T trust alias recovery routes');
  assert(/\/past-life-test/.test(fx.page404) && /\/raise-myself/.test(fx.page404), '404.html missing /past-life-test or /raise-myself GA4 recovery routes');

  // 5b. Portal/Tools static canonical preservation & instant-paint (zero canonical.href overwrite or opacity:0 container blocker)
  assert(!/canonical\.href\s*=/.test(fx.portalIndex), 'portal/index.html must not dynamically mutate <link rel="canonical">');
  assert(!/canonical\.href\s*=/.test(fx.portalI18nJs || ''), 'portal/js/i18n.js must not overwrite <link rel="canonical">');
  assert(!/canonical\.href\s*=/.test(fx.portalToolsIndex || ''), 'portal/tools/index.html must not dynamically mutate <link rel="canonical">');
  assert(!/\.container\s*\{\s*opacity:\s*0\s*;\s*\}/.test(fx.portalIndex), 'portal/index.html must not hide .container with opacity:0 before JS hydration');

  // 6. Zero broken 404 URLs in AI discovery manifests (llms.txt / llms-full.txt)
  checkLlmsUrls(fx.llmsTxt, 'llms.txt');
  checkLlmsUrls(fx.llmsFullTxt, 'llms-full.txt');

  // 7. All 12 locale blog hubs must have valid closed Wellness Lab hero CTA links, RSS discovery, and zero noindex article links
  const brokenHubs = [];
  const rssMissingHubs = [];
  const hubNoindexLinks = [];
  for (const [loc, html] of Object.entries(fx.blogHubs || {})) {
    const hasValidCta = /<a\s+href="\/portal\/tools\/wellness-lab\.html(?:\?lang=[a-z]{2})?"[^>]*>[^<]+<\/a>/i.test(html);
    const hasCorruptAnchor = /<a\s+href="\/portal\/tools\/<\/div>/i.test(html);
    if (!hasValidCta || hasCorruptAnchor) brokenHubs.push(loc);
    if (!/rel="alternate"[^>]*type="application\/rss\+xml"/i.test(html)) rssMissingHubs.push(loc);
    for (const am of html.matchAll(/href=["'](?:https:\/\/dopabrain\.com)?((?:\/portal\/blog\/)?(?:[a-z]{2}\/)?[a-z0-9_-]+\.html)["']/gi)) {
      const href = am[1];
      if (href.startsWith('/portal/') && !href.startsWith('/portal/blog/')) continue;
      const wp = href.startsWith('/portal/blog/') ? href : (/^[a-z]{2}\//.test(href) ? `/portal/blog/${href}` : `/portal/blog/${loc}/${href}`);
      if (!wp.endsWith('/index.html') && noindexSet.has(wp)) hubNoindexLinks.push(`${loc}:${wp}`);
    }
    if (loc === 'en') {
      for (const dm of html.matchAll(/^\s*\['([a-z0-9_-]+\.html)',/gim)) {
        const wp = `/portal/blog/en/${dm[1]}`;
        if (noindexSet.has(wp)) hubNoindexLinks.push(`en(D):${wp}`);
      }
    }
  }
  for (const am of (fx.rootBlogHub || '').matchAll(/href\s*:\s*['"](\/portal\/blog\/[^'"]+\.html)['"]|href=["'](\/portal\/blog\/[^"'#?]+\.html)["']/gi)) {
    const wp = am[1] || am[2];
    if (wp && !wp.endsWith('/index.html') && noindexSet.has(wp)) hubNoindexLinks.push(`root:${wp}`);
  }
  for (const cm of (fx.blogCatalogJs || '').matchAll(/"href"\s*:\s*"(\/portal\/blog\/[^"]+\.html)"/g)) {
    if (!cm[1].endsWith('/index.html') && noindexSet.has(cm[1])) hubNoindexLinks.push(`catalog:${cm[1]}`);
  }
  assert(brokenHubs.length === 0, `Locale blog hub(s) missing valid closed Wellness Lab hero CTA: ${brokenHubs.join(', ')}`);
  assert(rssMissingHubs.length === 0, `Locale blog hub(s) missing application/rss+xml discovery link: ${rssMissingHubs.join(', ')}`);
  assert(hubNoindexLinks.length === 0, `Blog hub(s) or catalog reference noindex page(s): ${hubNoindexLinks.slice(0, 5).join(', ')}`);

  // 7b. Zero dead 404 sameAs URLs (dev.to/swp1234 or disquiet.io/product/dopabrain)
  const deadSameAs = [];
  const checkDeadSameAs = (label, txt) => {
    if (/dev\.to\/swp1234|disquiet\.io\/product\/dopabrain/i.test(txt || '')) deadSameAs.push(label);
  };
  checkDeadSameAs('portal', fx.portalIndex);
  checkDeadSameAs('root-domain', fx.rootIndex);
  for (const [slug, html] of Object.entries(fx.coreGeoApps || {})) checkDeadSameAs(slug, html);
  for (const [slug, html] of Object.entries(fx.activeApps || {})) checkDeadSameAs(slug, html);
  assert(deadSameAs.length === 0, `Dead 404 sameAs URL remains in: ${[...new Set(deadSameAs)].join(', ')}`);

  // 8. Core 25 standalone apps must carry RSS auto-discovery + Organization sameAs GitHub entity anchor
  const coreEntries = Object.entries(fx.coreGeoApps || {});
  assert(coreEntries.length >= 25, `Expected >=25 core GEO apps, found ${coreEntries.length}`);
  const badCoreGeo = [];
  for (const [slug, html] of coreEntries) {
    const hasRss = /rel="alternate"[^>]*type="application\/rss\+xml"/i.test(html);
    const hasSameAs = /"sameAs"\s*:\s*\[[^\]]*https:\/\/github\.com\/swp1234/i.test(html);
    if (!hasRss || !hasSameAs) badCoreGeo.push(slug);
  }
  assert(badCoreGeo.length === 0, `Core standalone app(s) missing RSS or Organization.sameAs: ${badCoreGeo.join(', ')}`);

  // 9. Portal tools hub must also expose RSS auto-discovery
  assert(/rel="alternate"[^>]*type="application\/rss\+xml"/i.test(fx.portalToolsIndex || ''), 'portal/tools/index.html missing RSS auto-discovery link');

  // 10. cross-promo.js must exclude ad-suspended apps and avoid pomodoro-timer defaults
  const cpSuspendedBlock = (fx.crossPromoJs || '').match(/var\s+SUSPENDED_IDS\s*=\s*\[([\s\S]*?)\];/);
  assert(cpSuspendedBlock, 'portal/js/cross-promo.js missing SUSPENDED_IDS block');
  for (const slug of ['brain-type', 'emotional-age', 'burnout-test', 'pomodoro-timer', 'eq-test', 'work-style']) {
    assert(cpSuspendedBlock[1].includes(`'${slug}'`), `portal/js/cross-promo.js SUSPENDED_IDS missing ad-suspended slug: ${slug}`);
  }
  const cpBridgeLine = (fx.crossPromoJs || '').match(/var\s+EN_TOOL_BRIDGE_IDS\s*=\s*\[([\s\S]*?)\];/);
  const cpStratLine = (fx.crossPromoJs || '').match(/key:\s*'productivity'[\s\S]*?ids:\s*\[([\s\S]*?)\]/);
  assert(cpBridgeLine && !cpBridgeLine[1].includes("'pomodoro-timer'"), 'portal/js/cross-promo.js EN_TOOL_BRIDGE_IDS must not include pomodoro-timer');
  assert(cpStratLine && !cpStratLine[1].includes("'pomodoro-timer'"), 'portal/js/cross-promo.js productivity strategy must not include pomodoro-timer');

  // 11. app-data.js must not mark ad-suspended apps as isPopular: true
  const SUSPENDED_POPULAR_BLOCK = new Set([
    'dream-fortune', 'mbti-tips', 'sky-runner', 'emotion-temp', 'mbti-love',
    'stack-tower', 'emoji-merge', 'idle-clicker', 'number-puzzle', 'pomodoro-timer',
    'color-personality', 'dark-core', 'emotional-age', 'mbti-coffee', 'work-style',
    'dopamine-type', 'anxiety-type', 'brain-type', 'burnout-test', 'overthinker-test', 'eq-test',
  ]);
  let curAppId = null;
  for (const line of String(fx.appDataJs || '').split(/\r?\n/)) {
    const m = line.match(/^\s*id:\s*'([^']+)'/);
    if (m) curAppId = m[1];
    if (curAppId && /^\s*isPopular:\s*true\b/.test(line)) {
      assert(!SUSPENDED_POPULAR_BLOCK.has(curAppId), `portal/js/app-data.js marks ad-suspended app as isPopular: ${curAppId}`);
    }
  }

  // 12. personalize.js boostIds must never promote suspended or ad-suspended slugs
  const blockedBoostSet = new Set([...SUSPENDED_SLUGS, ...AD_SUSPENDED_CTA_SLUGS]);
  for (const pm of String(fx.personalizeJs || '').matchAll(/boostIds\.push\(([^)]+)\)/g)) {
    for (const sm of pm[1].matchAll(/['"]([a-z0-9-]+)['"]/g)) {
      assert(!blockedBoostSet.has(sm[1]), `portal/js/personalize.js boostIds promotes suspended/ad-suspended slug: ${sm[1]}`);
    }
  }

  // 13. Non-suspended active apps must not retain stale "60 FREE WELLNESS LABS" bridge copy, suspended links, or SVG JSON-LD images
  for (const [slug, html] of Object.entries(fx.activeApps || {})) {
    if (blockedBoostSet.has(slug)) continue;
    assert(
      !/\b60\s+(?:FREE\s+WELLNESS\s+LABS|free\s+Wellness\s+Labs|free\s+Mental\s+Wellness\s+Labs|Wellness\s+Labs)\b/i.test(html),
      `Active app ${slug} still contains stale "60 Wellness Labs" bridge copy`
    );
    if (slug !== 'portal' && slug !== 'root-domain') {
      for (const hm of html.matchAll(/href=["'](?:https:\/\/dopabrain\.com)?\/([a-z0-9-]+)\//gi)) {
        assert(!blockedBoostSet.has(hm[1]), `Active app ${slug} links to suspended/ad-suspended app /${hm[1]}/`);
      }
      assert(!/"image"\s*:\s*"[^"]+\.svg"/i.test(html), `Active app ${slug} JSON-LD "image" uses SVG instead of verified PNG`);
      assert(
        /property=["']og:image:width["'][^>]*content=["']1200["']|content=["']1200["'][^>]*property=["']og:image:width["']/i.test(html) &&
          /property=["']og:image:height["'][^>]*content=["']630["']|content=["']630["'][^>]*property=["']og:image:height["']/i.test(html),
        `Active app ${slug} missing 1200x630 og:image dimensions`
      );
      assert(/name=["']twitter:image["']/i.test(html), `Active app ${slug} missing twitter:image`);
      assert(/rel=["']apple-touch-icon["']/i.test(html), `Active app ${slug} missing apple-touch-icon`);
      assert(/name=["']theme-color["']/i.test(html), `Active app ${slug} missing theme-color`);
      assert(/property=["']og:image:type["']/i.test(html), `Active app ${slug} missing og:image:type`);
    }
  }

  // 14. Portal sub-hubs (tests/mbti) zero noindex leaks + blog-monetization 225 unification & Dec 2026 new5 chain
  for (const [hubName, hubHtml] of [['portal/tests/index.html', fx.portalTestsHub], ['portal/mbti/index.html', fx.portalMbtiHub]]) {
    for (const m of String(hubHtml || '').matchAll(/href=["'](\/portal\/blog\/[^"'#?]+)["']/gi)) {
      assert(!noindexSet.has(m[1]), `${hubName} links to noindex blog: ${m[1]}`);
    }
  }
  assert(!/220\s+(?:FREE\s+|Free\s+|Labos|Lab|GRATIS|무료|개|个|ラボ|ÜCRETSİZ|मुफ़्त|БЕСПЛАТНЫХ|практик)/i.test(fx.bmJs), 'blog-monetization.js still contains stale 220 lab count');
  for (const new5Slug of ['ai-prompt-fatigue-human-thinking-reset', 'subscription-creep-financial-calm-audit', 'second-screen-multitasking-dopamine-reset', 'chronotype-peak-focus-window-mapper', 'emotional-bandwidth-daily-capacity-gauge']) {
    assert(fx.bmJs.includes(new5Slug), `blog-monetization.js DEC2026_COMPANIONS missing ${new5Slug}`);
  }
  const faqPageCount = Object.values(fx.blogs).filter((html) => /"@type"\s*:\s*"FAQPage"/.test(html)).length;
  assert(faqPageCount >= 210, `Expected >=210 sitemap blogs with FAQPage schema, got ${faqPageCount}`);
  const lowHreflangBlogs = Object.entries(fx.blogs)
    .filter(([, h]) => (h.match(/hreflang="/gi) || []).length < 2)
    .map(([k]) => k);
  assert(lowHreflangBlogs.length === 0, `Sitemap blog(s) missing self + x-default hreflang: ${lowHreflangBlogs.slice(0, 5).join(', ')}`);
  assert(fx.hasPortalPngLogo, 'projects/portal/icon-512.png PNG logo is missing');
  const svgLogoBlogs = Object.entries(fx.blogs)
    .filter(([, h]) => /"logo"\s*:\s*\{[^}]*\.svg/i.test(h))
    .map(([k]) => k);
  assert(svgLogoBlogs.length === 0, `Sitemap blog(s) still use SVG publisher logo: ${svgLogoBlogs.slice(0, 5).join(', ')}`);
  const missingTwImgBlogs = Object.entries(fx.blogs)
    .filter(([, h]) => !/name=["']twitter:image["']/i.test(h))
    .map(([k]) => k);
  assert(missingTwImgBlogs.length === 0, `Sitemap blog(s) missing twitter:image: ${missingTwImgBlogs.slice(0, 5).join(', ')}`);
  const smallTwCardBlogs = Object.entries(fx.blogs)
    .filter(([, h]) => !/summary_large_image/i.test(h))
    .map(([k]) => k);
  assert(smallTwCardBlogs.length === 0, `Sitemap blog(s) not using summary_large_image: ${smallTwCardBlogs.slice(0, 5).join(', ')}`);
  const missingOgDimsBlogs = Object.entries(fx.blogs)
    .filter(([, h]) => !/property=["']og:image:width["']/i.test(h))
    .map(([k]) => k);
  assert(missingOgDimsBlogs.length === 0, `Sitemap blog(s) missing og:image:width: ${missingOgDimsBlogs.slice(0, 5).join(', ')}`);
  assert(!/\b220\+?\s+(?:Free\s+Wellness|browser-private\s+wellness)/i.test(fx.portalIndex), 'portal/index.html still contains stale 220+ wellness count');
  assert(!/Wellness\s+Lab\s*\(\s*220\s*\)/i.test(fx.portalGamesHub || ''), 'portal/games/index.html still contains stale Wellness Lab (220)');
  const staleBlogLabs = Object.entries(fx.blogs)
    .filter(([, h]) => /\b(1[5-9]\d|2[01]\d|220)\+?\s*(?:free\s+|interactive\s+)?(?:mental\s+)?(?:wellness|mind)\s+(?:labs?|tools?)/i.test(h))
    .map(([k]) => k);
  assert(staleBlogLabs.length === 0, `Sitemap blog(s) retain stale wellness lab count: ${staleBlogLabs.slice(0, 5).join(', ')}`);
  for (const [slug, html] of Object.entries(fx.activeApps || {})) {
    if (blockedBoostSet.has(slug) || slug === 'portal' || slug === 'root-domain') continue;
    assert(!/\b220\+?\s+(?:FREE\s+|free\s+|browser-local\s+|Mental\s+)?Wellness\s+Labs?\b/i.test(html), `Active app ${slug} retains stale 220 Wellness Labs bridge`);
  }

  // 15. Wave P28 & P32: 16 MBTI type pages (rich meta + Wellness Lab bridge + inLanguage), 18 portal hubs, 213 blog skip-links
  const mbtiEntries = Object.entries(fx.mbtiPages || {});
  assert(mbtiEntries.length === 16, `Expected 16 MBTI type pages, got ${mbtiEntries.length}`);
  for (const [fn, html] of mbtiEntries) {
    assert(/"@type"\s*:\s*"BreadcrumbList"/.test(html), `MBTI page ${fn} missing BreadcrumbList JSON-LD`);
    assert(/"inLanguage"/i.test(html), `MBTI page ${fn} missing Article inLanguage`);
    assert(/\/portal\/tools\//i.test(html), `MBTI page ${fn} missing Wellness Lab CTA bridge`);
    assert(/property=["']og:image:width["'][^>]*content=["']1200["']/i.test(html), `MBTI page ${fn} missing 1200px og:image:width`);
    assert(/name=["']twitter:image["']/i.test(html), `MBTI page ${fn} missing twitter:image`);
    assert(/rel=["']apple-touch-icon["']/i.test(html) && /name=["']theme-color["']/i.test(html) && /application\/rss\+xml/i.test(html), `MBTI page ${fn} missing apple-touch-icon, theme-color, or RSS discovery`);
    assert(!/"logo"\s*:\s*\{[^}]*\.svg|"logo"\s*:\s*"[^"]+\.svg"/i.test(html), `MBTI page ${fn} JSON-LD publisher logo still uses SVG`);
  }
  assert(/\/portal\/tools\//i.test(fx.mbtiEnhancerJs), 'mbti/type-page-enhancer.js missing Wellness Lab funnel bridge');
  assert(/\.skip-link\b/.test(fx.bmCss), 'blog-monetization.css missing .skip-link WCAG rule');
  const blogsMissingSkip = Object.entries(fx.blogs)
    .filter(([, h]) => !/class=["'][^"']*\bskip(?:-link)?\b/i.test(h))
    .map(([k]) => k);
  assert(blogsMissingSkip.length === 0, `Sitemap blog(s) missing WCAG skip-link: ${blogsMissingSkip.slice(0, 5).join(', ')}`);
  const blogsMissingRssOrPwa = Object.entries(fx.blogs)
    .filter(([, h]) => !/application\/rss\+xml/i.test(h) || !/rel=["']apple-touch-icon["']/i.test(h) || !/name=["']theme-color["']/i.test(h))
    .map(([k]) => k);
  assert(blogsMissingRssOrPwa.length === 0, `Sitemap blog(s) missing RSS, apple-touch-icon, or theme-color: ${blogsMissingRssOrPwa.slice(0, 5).join(', ')}`);
  const hubChecks = [
    ['portal/index.html', fx.portalIndex],
    ['portal/tools/index.html', fx.portalToolsIndex],
    ['portal/tests/index.html', fx.portalTestsHub],
    ['portal/mbti/index.html', fx.portalMbtiHub],
    ['portal/games/index.html', fx.portalGamesHub],
    ['portal/blog/index.html', fx.rootBlogHub],
    ...Object.entries(fx.blogHubs || {}).map(([loc, h]) => [`portal/blog/${loc}/index.html`, h]),
  ];
  assert(hubChecks.length === 18, `Expected 18 portal hubs, got ${hubChecks.length}`);
  for (const [hubLabel, html] of hubChecks) {
    assert(/summary_large_image/i.test(html), `Hub ${hubLabel} missing summary_large_image twitter card`);
    assert(/name=["']twitter:image["']/i.test(html), `Hub ${hubLabel} missing twitter:image`);
    assert(/property=["']og:image:width["'][^>]*content=["']1200["']/i.test(html), `Hub ${hubLabel} missing og:image:width=1200`);
    assert(/rel=["']apple-touch-icon["']/i.test(html) && /name=["']theme-color["']/i.test(html), `Hub ${hubLabel} missing apple-touch-icon or theme-color`);
    if (hubLabel !== 'portal/index.html' && hubLabel !== 'portal/tests/index.html') {
      assert(/"@type"\s*:\s*"BreadcrumbList"/.test(html), `Hub ${hubLabel} missing BreadcrumbList JSON-LD`);
    }
    if (hubLabel.startsWith('portal/blog/')) {
      assert(/class=["'][^"']*\bskip(?:-link)?\b/i.test(html), `Blog hub ${hubLabel} missing WCAG skip-link`);
    }
    assert(!/"logo"\s*:\s*\{[^}]*\.svg|"logo"\s*:\s*"[^"]+\.svg"/i.test(html), `Hub ${hubLabel} JSON-LD logo still uses SVG`);
  }

  // 16. Wave G15: 12-lang .bridge-card runtime localizer + root E-E-A-T HTTP 200 static aliases
  assert(
    fx.bmJs.includes('BRIDGE_APP_CARDS') &&
    fx.bmJs.includes('localizeToolBridgeCards') &&
    fx.bmJs.includes('tool_bridge_card_click'),
    'blog-monetization.js missing Wave G15 .bridge-card 12-lang localizer'
  );
  for (const [alias, html] of Object.entries(fx.rootAliases || {})) {
    assert(
      html &&
      /noindex,\s*follow/i.test(html) &&
      /rel=["']canonical["']/i.test(html) &&
      html.includes('window.location.replace') &&
      html.includes('min-height:44px'),
      `root-domain/${alias}/index.html missing HTTP 200 noindex/canonical/replace/44px alias contract`
    );
  }

  return {
    blogsChecked: Object.keys(fx.blogs).length,
    curatedCount,
    stickyCount,
    quickCheckCount,
    preconnectCount,
    activeAppsChecked: Object.keys(fx.activeApps).length,
  };
}

function runMutations(base) {
  const firstCuratedKey = Object.keys(base.blogs).find((k) => base.blogs[k].includes('data-bm-curated="1"'));
  const firstStickyKey = Object.keys(base.blogs).find((k) => base.blogs[k].includes('data-bm-sticky="1"'));
  const firstQuickKey = Object.keys(base.blogs).find((k) => base.blogs[k].includes('data-bm-check="1"'));
  const firstAppKey = Object.keys(base.activeApps)[0];
  const noPreconnectBlogs = Object.fromEntries(
    Object.entries(base.blogs).map(([k, v]) => [k, v.replace(/<link[^>]*rel="preconnect"[^>]*googlesyndication[^>]*>/gi, '')])
  );
  const cases = [
    ['synthetic-page-engage', { ...base, bmJs: `${base.bmJs}\nsendEvent('page_engage');` }],
    ['spam-guard-removed', { ...base, adLoader: base.adLoader.replace('function isSpamReferrer', 'function disabledGuard') }],
    ['missing-sponsored-rel', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: base.blogs[firstCuratedKey].replace(/\bsponsored\b/gi, '') } }],
    ['suspended-sticky-target', { ...base, blogs: { ...base.blogs, [firstStickyKey]: base.blogs[firstStickyKey].replace(/<a class="revenue-sticky-cta" href="\/[a-z0-9-]+\//i, '<a class="revenue-sticky-cta" href="/past-life/') } }],
    ['suspended-quickcheck-target', { ...base, blogs: { ...base.blogs, [firstQuickKey]: base.blogs[firstQuickKey].replace(/<a class="bm-qc-cta" href="\/[a-z0-9-]+\//i, '<a class="bm-qc-cta" href="/past-life/') } }],
    ['preconnect-stripped', { ...base, blogs: noPreconnectBlogs }],
    ['blog-gtag-blackout', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: base.blogs[firstCuratedKey].replace(/function\s+gtag\s*\(/gi, 'function broken(') } }],
    ['app-gtag-blackout', { ...base, activeApps: { ...base.activeApps, [firstAppKey]: base.activeApps[firstAppKey].replace(/function\s+gtag\s*\(/gi, 'function broken(') } }],
    ['404-head-guard-removed', { ...base, page404: base.page404.replace("method: 'HEAD'", "method: 'GET'") }],
    ['404-small-chip-target', { ...base, page404: base.page404.replace(/min-height:\s*44px;/g, 'min-height: 24px;') }],
    ['404-trust-and-test-aliases-removed', { ...base, page404: base.page404.replace('/attachment-style-test', '/removed-alias') }],
    ['llms-broken-404-link', { ...base, llmsTxt: `${base.llmsTxt}\n- [Broken](https://dopabrain.com/nonexistent-test-404/)` }],
    ['discover-max-image-preview-missing', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: base.blogs[firstCuratedKey].replace(/max-image-preview:\s*large/gi, 'max-image-preview:none') } }],
    ['curated-svg-og-image-regression', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: base.blogs[firstCuratedKey].replace(/(property="og:image"[^>]*content=")[^"]+(")/i, '$1https://dopabrain.com/portal/icon-512.svg$2') } }],
    ['bm-bridge-orphan-cta', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: `${base.blogs[firstCuratedKey]}\n</section><a class="bm-tool-bridge-cta" href="/portal/tools/grounding-exercise.html">Orphan</a></section>` } }],
    ['bm-bridge-unstyled-tb', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: `${base.blogs[firstCuratedKey]}\n<a class="bm-tb-cta" href="/portal/tools/grounding-exercise.html">Unstyled</a>` } }],
    ['bm-curated-i18n-removed', { ...base, bmJs: base.bmJs.replace(/CURATED_I18N/g, 'REMOVED_MAP') }],
    ['bm-tool-chrome-i18n-removed', { ...base, bmJs: base.bmJs.replace(/TOOL_CHROME_I18N/g, 'REMOVED_CHROME') }],
    ['bm-bridge-slug-attr-removed', { ...base, bmJs: base.bmJs.replace(/data-tool-slug/g, 'data-removed') }],
    ['app-missing-sponsored-rel', { ...base, activeApps: { ...base.activeApps, [firstAppKey]: `${base.activeApps[firstAppKey]}\n<a href="https://www.amazon.com/dp/0000000000?tag=dopabrain-20" rel="noopener nofollow">Book</a>` } }],
    ['bm-next-chain-removed', { ...base, bmJs: base.bmJs.replace(/NEXT_CHAIN_I18N/g, 'REMOVED_CHAIN') }],
    ['broken-og-image-404', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: base.blogs[firstCuratedKey].replace(/(property="og:image"[^>]*content=")[^"]+(")/i, '$1https://dopabrain.com/portal/img/og/nonexistent-404.png$2') } }],
    ['bm-mid-jump-removed', { ...base, bmJs: base.bmJs.replace(/MID_JUMP_I18N/g, 'REMOVED_MID_JUMP') }],
    ['app-untagged-amazon-link', { ...base, activeApps: { ...base.activeApps, [firstAppKey]: `${base.activeApps[firstAppKey]}\n<a href="https://www.amazon.com/dp/0000000000" rel="noopener sponsored">Book</a>` } }],
    ['app-svg-og-image', { ...base, activeApps: { ...base.activeApps, [firstAppKey]: `${base.activeApps[firstAppKey]}\n<meta property="og:image" content="https://dopabrain.com/icon-512.svg">` } }],
    ['bm-bridge-lang-sync-removed', { ...base, bmJs: base.bmJs.replace(/BRIDGE_APP_I18N/g, 'REMOVED_BRIDGE_I18N') }],
    ['blog-hub-broken-wellness-cta', { ...base, blogHubs: { ...base.blogHubs, ja: base.blogHubs.ja.replace(/<a\s+href="\/portal\/tools\/wellness-lab\.html[^"]*"[^>]*>[^<]+<\/a>/i, '<a href="/portal/tools/') } }],
    ['direct-blog-bounce-guard-removed', { ...base, adLoader: base.adLoader.replace('function isDirectBlogBounceRisk', 'function disabledDirectBounce') }],
    ['root-sw-cross-origin-or-ok-guard-removed', { ...base, rootSw: base.rootSw.replace('requestUrl.origin !== self.location.origin', 'false') }],
    ['portal-sw-ok-guard-removed', { ...base, portalSw: base.portalSw.replace('response && response.ok', 'true') }],
    ['blog-sitemap-bloat-regression', { ...base, blogs: Object.assign({}, base.blogs, Object.fromEntries(Array.from({ length: 120 }, (_, i) => [`bloat-${i}.html`, base.blogs[firstCuratedKey]]))) }],
    ['bm-share-bar-removed', { ...base, bmJs: base.bmJs.replace(/SHARE_BAR_I18N/g, 'REMOVED_SHARE') }],
    ['blog-missing-x-default', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: base.blogs[firstCuratedKey].replace(/hreflang=["']x-default["']/gi, 'hreflang="x-removed"') } }],
    ['portal-broken-sameas', { ...base, portalIndex: base.portalIndex.replace(/https:\/\/github\.com\/swp1234/g, 'https://github.com/dopabrain') }],
    ['portal-svg-og-type', { ...base, portalIndex: base.portalIndex.replace('content="image/png"', 'content="image/svg+xml"') }],
    ['robots-missing-oai-searchbot', { ...base, robotsTxt: base.robotsTxt.replace(/OAI-SearchBot/gi, 'RemovedBot') }],
    ['bm-next-guides-removed', { ...base, bmJs: base.bmJs.replace(/NEXT_GUIDES_I18N/g, 'REMOVED_NEXT_GUIDES') }],
    ['focused-guides-index-broken', { ...base, guidesIndexRaw: '[{"l":"en","u":"en/nonexistent-404.html","t":"Broken","g":"stress"}]' }],
    ['rss-feed-missing', { ...base, rssFeeds: { ...base.rssFeeds, 'feed.xml': '' } }],
    ['rss-discovery-link-missing', { ...base, rootIndex: base.rootIndex.replace(/application\/rss\+xml/g, 'text/plain') }],
    ['key-takeaways-coverage-drop', { ...base, blogs: Object.fromEntries(Object.entries(base.blogs).map(([k, v]) => [k, v.replace(/bm-key-takeaways/g, 'removed-takeaways')])) }],
    ['active-app-sw-guard-removed', { ...base, activeSws: { ...base.activeSws, 'white-noise': base.activeSws['white-noise'].replace(/self\.location\.origin/g, 'location.href') } }],
    ['bm-toc-removed', { ...base, bmJs: base.bmJs.replace(/TOC_I18N/g, 'REMOVED_TOC') }],
    ['blog-hub-rss-discovery-missing', { ...base, blogHubs: { ...base.blogHubs, es: base.blogHubs.es.replace(/application\/rss\+xml/g, 'text/plain') } }],
    ['core-apps-rss-sameas-missing', { ...base, coreGeoApps: { ...base.coreGeoApps, 'emotional-age': base.coreGeoApps['emotional-age'].replace(/https:\/\/github\.com\/swp1234/g, 'https://example.com') } }],
    ['portal-tools-hub-rss-missing', { ...base, portalToolsIndex: base.portalToolsIndex.replace(/application\/rss\+xml/g, 'text/plain') }],
    ['active-app-rss-sameas-missing', { ...base, activeApps: { ...base.activeApps, 'pomodoro-timer': base.activeApps['pomodoro-timer'].replace(/application\/rss\+xml/g, 'text/plain') } }],
    ['stray-template-lang-dir', { ...base, hasStrayLangDir: true }],
    ['direct-tools-bounce-guard-removed', { ...base, adLoader: base.adLoader.replace('function isDirectToolsBounceRisk', 'function disabledToolsBounce') }],
    ['spam-serpcraft-removed', { ...base, adLoader: base.adLoader.replace('serpcraft.online', 'example.invalid') }],
    ['hreflang-to-noindex-regression', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: `${base.blogs[firstCuratedKey]}\n<link rel="alternate" hreflang="en" href="https://dopabrain.com${[...base.noindexBlogSet][0]}">` } }],
    ['anchor-to-noindex-regression', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: `${base.blogs[firstCuratedKey]}\n<a href="${[...base.noindexBlogSet][0]}">Dead Link</a>` } }],
    ['hub-to-noindex-regression', { ...base, blogHubs: { ...base.blogHubs, fr: `${base.blogHubs.fr}\n<a href="${[...base.noindexBlogSet][0]}">Dead Hub Card</a>` } }],
    ['dead-404-sameas-regression', { ...base, coreGeoApps: { ...base.coreGeoApps, 'stress-check': `${base.coreGeoApps['stress-check']}\n"sameAs":["https://dev.to/swp1234"]` } }],
    ['ad-suspended-blog-cta-leak', { ...base, blogs: { ...base.blogs, [firstQuickKey]: base.blogs[firstQuickKey].replace(/<a class="bm-qc-cta" href="\/[a-z0-9-]+\//i, '<a class="bm-qc-cta" href="/burnout-test/') } }],
    ['raw-adsense-app-leak', { ...base, activeApps: { ...base.activeApps, 'stress-check': base.activeApps['stress-check'].replace('/portal/js/ad-loader.js', 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3600813755953882') } }],
    ['raw-adsense-portal-noindex-leak', { ...base, portalRawAdsenseFiles: ['blog/zh/daily-tarot-reading-guide.html'] }],
    ['ad-loader-bot-guard-removed', { ...base, adLoader: base.adLoader.replace('function isAutomatedBrowser', 'function disabledAutomatedBrowser') }],
    ['cross-promo-ad-suspended-leak', { ...base, crossPromoJs: base.crossPromoJs.replace("'burnout-test'", "'removed-burnout'") }],
    ['curated-blog-body-suspended-leak', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: `${base.blogs[firstCuratedKey]}\n<a href="/emotional-age/?lang=en">EQ Test</a>` } }],
    ['app-data-suspended-popular-leak', { ...base, appDataJs: base.appDataJs.replace(/(id:\s*'dream-fortune'[\s\S]{0,600}?isPopular:\s*)false/, '$1true') }],
    ['personalize-suspended-boost-leak', { ...base, personalizeJs: base.personalizeJs.replace("'fortune-cookie'", "'daily-tarot'") }],
    ['active-app-stale-60-wellness-bridge', { ...base, activeApps: { ...base.activeApps, affirmation: `${base.activeApps.affirmation}\n<span>60 FREE WELLNESS LABS</span>` } }],
    ['portal-canonical-mutation-regression', { ...base, portalI18nJs: `${base.portalI18nJs}\ncanonical.href = targetHref;` }],
    ['portal-container-opacity0-blocker', { ...base, portalIndex: base.portalIndex.replace('<head>', '<head>\n<style>.container { opacity: 0; }</style>') }],
    ['404-past-life-alias-removed', { ...base, page404: base.page404.replace('/past-life-test', '/removed-alias') }],
    ['tests-hub-noindex-leak', { ...base, portalTestsHub: `${base.portalTestsHub}\n<a href="${[...base.noindexBlogSet][0]}">Leak</a>` }],
    ['bm-stale-220-count', { ...base, bmJs: base.bmJs.replace(/225 FREE WELLNESS LABS/g, '220 FREE WELLNESS LABS') }],
    ['bm-missing-new5-companion', { ...base, bmJs: base.bmJs.replace(/ai-prompt-fatigue-human-thinking-reset/g, 'removed-new5-slug') }],
    ['faqpage-coverage-drop', { ...base, blogs: Object.fromEntries(Object.entries(base.blogs).map(([k, v]) => [k, v.replace(/"FAQPage"/g, '"WebPage"')])) }],
    ['flagship-stale-220-bridge', { ...base, activeApps: { ...base.activeApps, 'iq-test': `${base.activeApps['iq-test']}\n<span>220 FREE WELLNESS LABS</span>` } }],
    ['portal-index-stale-220', { ...base, portalIndex: base.portalIndex.replace(/225\+\s+Free\s+Wellness/g, '220+ Free Wellness') }],
    ['portal-games-stale-220', { ...base, portalGamesHub: (base.portalGamesHub || '').replace(/Wellness Lab \(225\)/g, 'Wellness Lab (220)') }],
    ['blog-stale-wellness-count', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: `${base.blogs[firstCuratedKey]}\n<a href="/portal/tools/wellness-lab.html">220 Wellness Labs</a>` } }],
    ['active-app-suspended-link-leak', { ...base, activeApps: { ...base.activeApps, 'name-match': `${base.activeApps['name-match']}\n<a href="/mbti-love/">MBTI Love</a>` } }],
    ['active-app-svg-jsonld-image', { ...base, activeApps: { ...base.activeApps, affirmation: base.activeApps.affirmation.replace(/affirmation\.png"/g, 'icon-512.svg"') } }],
    ['blog-low-hreflang-regression', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: base.blogs[firstCuratedKey].replace(/hreflang="/gi, 'data-removed="') } }],
    ['blog-svg-publisher-logo', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: `${base.blogs[firstCuratedKey]}\n<script type="application/ld+json">{"logo":{"@type":"ImageObject","url":"https://dopabrain.com/portal/icon-512.svg"}}</script>` } }],
    ['blog-missing-twitter-image', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: base.blogs[firstCuratedKey].replace(/name=["']twitter:image["']/gi, 'name="twitter:removed"') } }],
    ['blog-missing-og-image-dims', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: base.blogs[firstCuratedKey].replace(/property=["']og:image:width["']/gi, 'property="og:removed"') } }],
    ['active-app-og-dims-or-tw-img', { ...base, activeApps: { ...base.activeApps, affirmation: base.activeApps.affirmation.replace(/(property=["']og:image:width["'][^>]*content=["'])1200(["'])/i, '$1512$2') } }],
    ['mbti-rich-meta-regression', { ...base, mbtiPages: { ...base.mbtiPages, 'intj.html': base.mbtiPages['intj.html'].replace('BreadcrumbList', 'RemovedList') } }],
    ['portal-hub-social-meta-regression', { ...base, portalToolsIndex: base.portalToolsIndex.replace(/property=["']og:image:width["']/gi, 'property="og:removed"') }],
    ['mbti-wellness-bridge-or-inlang-removed', { ...base, mbtiPages: { ...base.mbtiPages, 'intj.html': base.mbtiPages['intj.html'].replace(/\/portal\/tools\//gi, '/portal/removed/') } }],
    ['blog-skip-link-a11y-regression', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: base.blogs[firstCuratedKey].replace(/class=["'][^"']*\bskip(?:-link)?\b[^"']*["']/gi, 'class="removed-a11y"') } }],
    ['active-app-pwa-meta-regression', { ...base, activeApps: { ...base.activeApps, affirmation: base.activeApps.affirmation.replace(/name=["']theme-color["']/gi, 'name="removed-theme"') } }],
    ['hub-pwa-breadcrumb-or-skip-regression', { ...base, blogHubs: { ...base.blogHubs, ko: base.blogHubs.ko.replace(/class=["'][^"']*\bskip(?:-link)?\b[^"']*["']/gi, 'class="removed"') } }],
    ['blog-rss-or-pwa-meta-regression', { ...base, blogs: { ...base.blogs, [firstCuratedKey]: base.blogs[firstCuratedKey].replace(/rel=["']apple-touch-icon["']/gi, 'rel="removed-icon"') } }],
    ['mbti-rss-or-pwa-meta-regression', { ...base, mbtiPages: { ...base.mbtiPages, 'intj.html': base.mbtiPages['intj.html'].replace(/application\/rss\+xml/gi, 'text/plain') } }],
    ['bm-bridge-triage-removed', { ...base, bmJs: base.bmJs.replace(/BRIDGE_TRIAGE_I18N/g, 'REMOVED_TRIAGE') }],
    ['bm-whatsapp-threads-share-removed', { ...base, bmJs: base.bmJs.replace(/share_method:\s*['"]whatsapp['"]/g, "share_method: 'removed'") }],
    ['viral-challenge-bar-missing', { ...base, viralChallengeJs: '' }],
    ['seasonal-tool-missing-viral-or-sitemap', { ...base, portalSitemap: base.portalSitemap.replace('2026-emotional-wrapped.html', 'removed-wrapped.html') }],
    ['viral-loop-app-missing-bar', { ...base, activeApps: { ...base.activeApps, 'stress-check': (base.activeApps['stress-check'] || '').replace(/viral-challenge-bar\.js/g, 'removed.js') } }],
    ['bm-bridge-card-localizer-removed', { ...base, bmJs: base.bmJs.replace(/localizeToolBridgeCards/g, 'removedLocalizer') }],
    ['root-eeat-aliases-missing', { ...base, rootAliases: { ...base.rootAliases, impressum: '' } }],
  ];

  for (const [name, mutated] of cases) {
    let caught = false;
    try {
      verifySource(mutated);
    } catch (err) {
      caught = true;
      console.log(`[PASS] ${name}: ${err.message}`);
    }
    assert(caught, `Mutation escaped: ${name}`);
  }
  console.log(`[PASS] blog monetization mutation summary ${cases.length}/${cases.length} detected`);
}

function main() {
  const base = loadFixture();
  const res = verifySource(base);
  if (process.argv.includes('--mutations')) runMutations(base);
  console.log(`[PASS] Blog monetization & telemetry contracts verified (${res.blogsChecked} sitemap blogs, ${res.curatedCount} curated, ${res.stickyCount} sticky CTAs, ${res.quickCheckCount} quick-checks, ${res.preconnectCount} preconnect, ${res.activeAppsChecked} active apps, 404 recovery)`);
}

main();
