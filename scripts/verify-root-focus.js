#!/usr/bin/env node
const fs = require('fs');
const http = require('http');
const path = require('path');
const { chromium } = require('playwright');

const WORKSPACE = path.resolve(__dirname, '..');
const DEFAULT_ROOT_DIR = path.join(WORKSPACE, 'projects', 'root-domain');
const DEFAULT_PROJECTS_DIR = path.join(WORKSPACE, 'projects');
const LANGS = ['ko', 'en', 'zh', 'hi', 'ru', 'ja', 'es', 'pt', 'id', 'tr', 'de', 'fr'];
const HREFLANGS = [...LANGS, 'x-default'];
const PRIMARY_PATH = '/stress-check/';
const START_PATHS = ['/hsp-test/', '/detox-timer/', '/love-language/'];
const SIGNAL_PATH = '/portal/blog/ko/dopamine-detox-guide-reset-brain.html';
const HEALTH_PATHS = [
  ...new Set([
    PRIMARY_PATH,
    ...START_PATHS,
    '/puzzle-2048/coach.html',
    SIGNAL_PATH,
    '/portal/',
    '/portal/blog/ko/',
    '/portal/about.html',
    '/portal/terms.html',
    '/portal/privacy-policy.html',
  ]),
];
const REQUIRED_SCHEMA_TYPES = ['CollectionPage', 'ItemList', 'Organization', 'WebSite'];
const CRASH_PATTERN = /ReferenceError|TypeError|SyntaxError|Unhandled|is not defined|is not a function/i;
const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8', '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon', '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
};

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function normalizeText(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

function normalizeHtmlText(value) {
  return String(value || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

function valueAt(object, dottedKey) {
  return dottedKey.split('.').reduce((value, key) => value && value[key], object);
}

function readLocales(rootDir) {
  const localeDir = path.join(rootDir, 'js', 'locales');
  const requiredKeys = [
    'app.title', 'app.description', 'a11y.skip',
    'nav.tests', 'nav.games', 'nav.guides', 'nav.allDesktop', 'nav.allMobile',
    'hero.titleHtml', 'hero.subtitle', 'hero.meta', 'cta.primary',
    'startHere.title', 'startHere.more',
    'startHere.hspTitle', 'startHere.hspDesc',
    'startHere.timerTitle', 'startHere.timerDesc',
    'startHere.loveTitle', 'startHere.loveDesc',
    'signal.label', 'signal.title',
    'footer.copyright', 'footer.about', 'footer.terms', 'footer.privacy',
  ];
  return Object.fromEntries(LANGS.map((lang) => {
    const localePath = path.join(localeDir, `${lang}.json`);
    assert(fs.existsSync(localePath), `Missing locale file: ${lang}.json`);
    let locale;
    try {
      locale = JSON.parse(fs.readFileSync(localePath, 'utf8'));
    } catch (error) {
      throw new Error(`Invalid locale JSON: ${lang}.json (${error.message})`);
    }
    for (const key of requiredKeys) {
      assert(normalizeText(valueAt(locale, key)), `Missing locale key: ${lang}.${key}`);
    }
    return [lang, locale];
  }));
}

function resolveStaticFile(urlPath, rootDir, projectsDir) {
  const decoded = decodeURIComponent(urlPath.split('?')[0]);
  const normalized = path.posix.normalize(decoded).replace(/^\/+/, '');
  assert(!normalized.startsWith('..'), `Blocked path escape: ${urlPath}`);
  const rootFirst = normalized === '' || normalized === 'index.html' || normalized.startsWith('js/') || normalized.startsWith('img/') || !normalized.includes('/');
  const candidates = rootFirst
    ? [path.join(rootDir, normalized || 'index.html'), path.join(projectsDir, normalized)]
    : [path.join(projectsDir, normalized), path.join(rootDir, normalized)];
  for (let candidate of candidates) {
    const resolved = path.resolve(candidate);
    const allowed = resolved.startsWith(path.resolve(rootDir)) || resolved.startsWith(path.resolve(projectsDir));
    if (!allowed || !fs.existsSync(resolved)) continue;
    candidate = fs.statSync(resolved).isDirectory() ? path.join(resolved, 'index.html') : resolved;
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  return null;
}

async function startLocalServer(rootDir = DEFAULT_ROOT_DIR, projectsDir = DEFAULT_PROJECTS_DIR) {
  const server = http.createServer((request, response) => {
    try {
      const filePath = resolveStaticFile(request.url || '/', rootDir, projectsDir);
      if (!filePath) {
        response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('Not Found');
        return;
      }
      const body = fs.readFileSync(filePath);
      response.writeHead(200, {
        'Cache-Control': 'no-store',
        'Content-Type': MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      });
      response.end(request.method === 'HEAD' ? undefined : body);
    } catch (error) {
      response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end(error.message);
    }
  });
  let port = 20000 + Math.floor(Math.random() * 15000);
  for (let attempt = 0; attempt < 20; attempt += 1) {
    try {
      await new Promise((resolve, reject) => {
        const onError = (error) => reject(error);
        server.once('error', onError);
        server.listen(port, '127.0.0.1', () => {
          server.removeListener('error', onError);
          resolve();
        });
      });
      break;
    } catch (error) {
      if (error.code !== 'EADDRINUSE' || attempt === 19) throw error;
      port += 1;
    }
  }
  const address = server.address();
  return {
    origin: `http://127.0.0.1:${address.port}`,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}

function schemaTypes(blocks) {
  const types = new Set();
  const visit = (node) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) return node.forEach(visit);
    const values = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
    values.filter(Boolean).forEach((value) => types.add(value));
    Object.values(node).forEach(visit);
  };
  blocks.forEach(visit);
  return [...types];
}

async function instrumentAnalytics(page) {
  await page.addInitScript(() => {
    const events = [];
    const layer = [];
    const basePush = Array.prototype.push;
    layer.push = function pushProxy(...items) {
      for (const item of items) {
        const args = Array.from(item);
        if (args[0] === 'event') events.push({ name: args[1], params: args[2] || {} });
      }
      return basePush.apply(this, items);
    };
    window.__rootVerifierEvents = events;
    window.dataLayer = layer;
  });
}

async function readPageState(page) {
  return page.evaluate(() => {
    const pathOf = (node) => new URL(node.href, location.href).pathname;
    const rectOf = (node) => {
      const rect = node.getBoundingClientRect();
      return { top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right, width: rect.width, height: rect.height };
    };
    const isDisplayed = (node) => {
      let cur = node;
      while (cur && cur.nodeType === 1) {
        if (getComputedStyle(cur).display === 'none') return false;
        cur = cur.parentElement;
      }
      return true;
    };
    const ids = [...document.querySelectorAll('[id]')].map((node) => node.id);
    const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
    const schemaBlocks = [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map((script) => JSON.parse(script.textContent));
    const keyText = Object.fromEntries([...document.querySelectorAll('[data-i18n], [data-i18n-html]')]
      .map((node) => [node.dataset.i18n || node.dataset.i18nHtml, (node.innerText || node.textContent).replace(/\s+/g, ' ').trim()]));
    const interactive = [...document.querySelectorAll('.site-header a, .site-header button, #hero-primary-cta, #section-more-link, .start-card, #culture-signal-link, .site-footer a')]
      .filter(isDisplayed)
      .map((node) => ({ selector: node.id || node.className || node.tagName, ...rectOf(node) }));
    const primary = document.querySelector('#hero-primary-cta');
    const startHere = document.querySelector('#start-here');
    const readingBand = document.querySelector('#reading-band');
    const signal = document.querySelector('#culture-signal-link');
    const signalArrow = signal?.querySelector('.reading-arrow');
    const langSelector = document.querySelector('.language-selector');
    const svgAssets = [...document.querySelectorAll('img[src^="img/d/"]')].map((img) => ({
      src: img.getAttribute('src'),
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
    }));
    return {
      title: document.title,
      lang: document.documentElement.lang,
      keyText,
      primaryPath: pathOf(primary),
      primaryRect: rectOf(primary),
      primaryVisible: Boolean(primary && getComputedStyle(primary).display !== 'none' &&
        getComputedStyle(primary).visibility !== 'hidden' && Number(getComputedStyle(primary).opacity) > 0 &&
        primary.getBoundingClientRect().width > 0 && primary.getBoundingClientRect().height > 0),
      startPaths: [...document.querySelectorAll('.start-card')].map(pathOf),
      startRect: rectOf(startHere),
      signalPath: signal ? pathOf(signal) : '',
      signal: {
        app: signal?.dataset.app || '',
        event: signal?.dataset.rootEvent || '',
        eventCount: document.querySelectorAll('[data-root-event="root_trend_click"]').length,
        idCount: document.querySelectorAll('#culture-signal-link').length,
        linkCount: document.querySelectorAll('.culture-signal-link').length,
        bandFollowsStart: readingBand?.previousElementSibling === startHere,
        position: signal ? getComputedStyle(signal).position : '',
        rect: signal ? rectOf(signal) : null,
        surface: signal?.dataset.rootSurface || '',
        tabIndex: signal?.tabIndex ?? -1,
        arrowHidden: signalArrow?.getAttribute('aria-hidden') || '',
      },
      svgAssets,
      langSelectorPosition: langSelector ? getComputedStyle(langSelector).position : '',
      legacyCount: document.querySelectorAll('.country-content-rail, .quick-cats, .stats-row, .app-grid, .site-directory, .top-picks, .fresh-highlights, .pick-card').length,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      duplicateIds,
      schemaBlocks,
      canonical: document.querySelector('link[rel="canonical"]')?.href || '',
      hreflangs: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((node) => node.hreflang),
      interactive,
      skipTarget: document.querySelector('.skip-link')?.getAttribute('href') || '',
      mainExists: Boolean(document.querySelector('main#main-content')),
      guidesHref: document.querySelector('#nav-guides-link')?.getAttribute('href') || '',
      archiveHref: document.querySelector('#cta-link')?.getAttribute('href') || '',
    };
  });
}

function assertPageState(state, locale, lang, viewport) {
  assert(state.title === locale.app.title, `${lang}/${viewport.name}: localized title mismatch`);
  assert(state.lang === lang, `${lang}/${viewport.name}: html lang mismatch`);
  for (const key of [
    'hero.subtitle', 'hero.meta', 'cta.primary',
    'startHere.title', 'startHere.more',
    'startHere.hspTitle', 'startHere.hspDesc',
    'startHere.timerTitle', 'startHere.timerDesc',
    'startHere.loveTitle', 'startHere.loveDesc',
    'signal.label', 'signal.title',
    'footer.copyright', 'footer.about', 'footer.terms', 'footer.privacy',
  ]) {
    assert(state.keyText[key] === normalizeText(valueAt(locale, key)), `${lang}/${viewport.name}: untranslated key ${key}`);
  }
  assert(state.keyText['hero.titleHtml'] === normalizeHtmlText(locale.hero.titleHtml), `${lang}/${viewport.name}: untranslated hero.titleHtml`);
  assert(state.primaryPath === PRIMARY_PATH, `${lang}/${viewport.name}: Primary CTA path mismatch`);
  assert(JSON.stringify(state.startPaths) === JSON.stringify(START_PATHS), `${lang}/${viewport.name}: Focus start paths mismatch`);
  assert(state.guidesHref === `/portal/blog/${lang}/`, `${lang}/${viewport.name}: Guides link language mismatch (${state.guidesHref})`);
  assert(state.archiveHref.includes(`lang=${lang}`), `${lang}/${viewport.name}: Archive link language param missing`);
  assert(state.signalPath === SIGNAL_PATH, `${lang}/${viewport.name}: Culture signal path mismatch`);
  assert(state.signal.idCount === 1 && state.signal.linkCount === 1, `${lang}/${viewport.name}: Culture signal count mismatch`);
  assert(state.signal.eventCount === 1 && state.signal.event === 'root_trend_click', `${lang}/${viewport.name}: Culture signal event binding mismatch`);
  assert(state.signal.surface === 'culture_signal', `${lang}/${viewport.name}: Culture signal surface mismatch`);
  assert(state.signal.app === 'dopamine-detox-guide', `${lang}/${viewport.name}: Culture signal app mismatch`);
  assert(state.signal.bandFollowsStart, `${lang}/${viewport.name}: Reading band must follow Start Here`);
  assert(state.signal.position === 'static', `${lang}/${viewport.name}: Culture signal must stay in normal flow`);
  assert(state.signal.tabIndex === 0, `${lang}/${viewport.name}: Culture signal is not keyboard focusable`);
  assert(state.signal.arrowHidden === 'true', `${lang}/${viewport.name}: Culture signal arrow is exposed to assistive technology`);
  assert(state.signal.rect && state.signal.rect.width >= 44 && state.signal.rect.height >= 44 && state.signal.rect.height <= 180,
    `${lang}/${viewport.name}: Culture signal height out of range`);
  assert(state.startRect.top >= 0 && state.startRect.top < viewport.height,
    `${lang}/${viewport.name}: Start Here no longer begins in the initial viewport (${state.startRect.top} >= ${viewport.height})`);
  assert(state.svgAssets.length === 5 && state.svgAssets.every((asset) => asset.complete && asset.naturalWidth > 0),
    `${lang}/${viewport.name}: One or more Option D SVG assets failed to load`);
  assert(state.langSelectorPosition !== 'fixed', `${lang}/${viewport.name}: Language selector must stay in header flow, not fixed`);
  assert(state.legacyCount === 0, `${lang}/${viewport.name}: Legacy discovery surface remains`);
  assert(state.overflow <= 0, `${lang}/${viewport.name}: horizontal overflow (${state.overflow}px)`);
  assert(state.duplicateIds.length === 0, `${lang}/${viewport.name}: Duplicate DOM IDs: ${state.duplicateIds.join(', ')}`);
  assert(state.primaryVisible, `${lang}/${viewport.name}: Primary CTA is not visible`);
  assert(state.primaryRect.width >= 44 && state.primaryRect.height >= 44, `${lang}/${viewport.name}: Primary CTA touch target is too small`);
  assert(state.primaryRect.top >= 0 && state.primaryRect.bottom <= viewport.height, `${lang}/${viewport.name}: Primary CTA is outside the initial viewport`);
  assert(state.interactive.every((item) => item.width >= 44 && item.height >= 44),
    `${lang}/${viewport.name}: Interactive target below 44px: ${JSON.stringify(state.interactive.filter((item) => item.width < 44 || item.height < 44))}`);
  assert(state.skipTarget === '#main-content' && state.mainExists, `${lang}/${viewport.name}: Skip link target is broken`);
  assert(state.canonical === 'https://dopabrain.com/', `${lang}/${viewport.name}: Canonical URL mismatch`);
  assert(JSON.stringify([...state.hreflangs].sort()) === JSON.stringify([...HREFLANGS].sort()), `${lang}/${viewport.name}: hreflang set mismatch`);
  const types = schemaTypes(state.schemaBlocks);
  for (const type of REQUIRED_SCHEMA_TYPES) assert(types.includes(type), `${lang}/${viewport.name}: Missing schema type ${type}`);
}

async function assertAnalytics(page) {
  const waitForEvent = (predicate) => page.waitForFunction(predicate, null, { timeout: 3000 });
  await waitForEvent(() => window.__rootVerifierEvents.some((event) => event.name === 'root_view'));
  const rootViews = await page.evaluate(() => window.__rootVerifierEvents.filter((event) => event.name === 'root_view'));
  assert(rootViews.length === 1, 'root_view must fire exactly once');
  assert(rootViews[0].params.design_variant === 'd_walk', 'root_view design_variant mismatch');
  assert(rootViews[0].params.start_card_count === 3, 'root_view start card count mismatch');
  assert(rootViews[0].params.culture_signal_count === 1, 'root_view culture signal count mismatch');
  assert(rootViews[0].params.archive_link_count === 1, 'root_view archive link count mismatch');
  await page.locator('#hero-primary-cta').evaluate((node) => node.addEventListener('click', (event) => event.preventDefault(), { capture: true }));
  await page.locator('#hero-primary-cta').click();
  await waitForEvent(() => window.__rootVerifierEvents.some((event) => event.name === 'root_cta_click' && event.params.surface === 'hero_primary_stress'));
  await page.locator('.start-card').first().evaluate((node) => node.addEventListener('click', (event) => event.preventDefault(), { capture: true }));
  await page.locator('.start-card').first().click();
  await waitForEvent(() => window.__rootVerifierEvents.some((event) => event.name === 'root_cta_click' && event.params.surface === 'hero_start_hsp'));
  await page.locator('#culture-signal-link').evaluate((node) => node.addEventListener('click', (event) => event.preventDefault(), { capture: true }));
  await page.locator('#culture-signal-title').click();
  await waitForEvent(() => window.__rootVerifierEvents.some((event) => event.name === 'root_trend_click' && event.params.surface === 'culture_signal'));
  const trendEvents = await page.evaluate(() => window.__rootVerifierEvents.filter((event) => event.name === 'root_trend_click'));
  assert(trendEvents.length === 1, 'root_trend_click must fire exactly once for one child click');
  assert(trendEvents[0].params.surface === 'culture_signal', 'root_trend_click surface mismatch');
  assert(trendEvents[0].params.destination === SIGNAL_PATH, 'root_trend_click destination mismatch');
  assert(trendEvents[0].params.app_id === 'dopamine-detox-guide', 'root_trend_click app mismatch');
  await page.locator('#lang-toggle').click();
  await page.locator('.lang-option[data-lang="fr"]').click();
  await waitForEvent(() => window.__rootVerifierEvents.some((event) => event.name === 'root_language_change' && event.params.language === 'fr'));
  const frGuides = await page.locator('#nav-guides-link').getAttribute('href');
  assert(frGuides === '/portal/blog/fr/', `Guides link did not update to French (${frGuides})`);
}

async function assertHealthyLinks(context, origin) {
  for (const routePath of HEALTH_PATHS) {
    const response = await context.request.get(new URL(routePath, origin).href, { timeout: 15000 });
    assert(response.status() >= 200 && response.status() < 400, `Broken focus link: ${routePath} (${response.status()})`);
  }
}

function assertRootSwGuards(rootDir) {
  const swPath = path.join(rootDir, 'sw.js');
  assert(fs.existsSync(swPath), 'root-domain/sw.js missing');
  const sw = fs.readFileSync(swPath, 'utf8');
  assert(/method\s*!==\s*['"]GET['"]/.test(sw), 'root-domain/sw.js missing GET method guard');
  assert(/origin\s*!==\s*self\.location\.origin/.test(sw), 'root-domain/sw.js missing same-origin guard');
  assert(/\.ok\b/.test(sw), 'root-domain/sw.js missing response.ok cache guard');
}

async function verifyRootFocus(options = {}) {
  const rootDir = path.resolve(options.rootDir || DEFAULT_ROOT_DIR);
  const projectsDir = path.resolve(options.projectsDir || DEFAULT_PROJECTS_DIR);
  assertRootSwGuards(rootDir);
  const locales = readLocales(rootDir);
  const languages = options.languages || LANGS;
  const viewports = options.viewports || [
    { name: 'mobile', width: 390, height: 844 },
    { name: 'desktop', width: 1440, height: 900 },
  ];
  const ownServer = options.origin ? null : await startLocalServer(rootDir, projectsDir);
  const origin = options.origin || ownServer.origin;
  const originHost = new URL(origin).host;
  const browser = await chromium.launch({ headless: true });
  const results = [];
  try {
    for (const viewport of viewports) {
      for (const lang of languages) {
        const context = await browser.newContext({ viewport });
        const page = await context.newPage();
        const runtimeErrors = [];
        await instrumentAnalytics(page);
        page.on('pageerror', (error) => runtimeErrors.push(error.message));
        page.on('console', (message) => {
          if (message.type() === 'error' && CRASH_PATTERN.test(message.text())) runtimeErrors.push(message.text());
        });
        await page.route('**/*', (route) => {
          const url = new URL(route.request().url());
          return url.host === originHost ? route.continue() : route.abort();
        });
        try {
          const response = await page.goto(`${origin}/?lang=${lang}`, { waitUntil: 'domcontentloaded', timeout: 20000 });
          assert(response && response.ok(), `${lang}/${viewport.name}: Root response failed`);
          await page.waitForFunction(() => getComputedStyle(document.getElementById('app-loader')).display === 'none');
          await page.waitForFunction((expected) => document.documentElement.lang === expected, lang);
          await page.waitForFunction(() => [...document.querySelectorAll('.hero-anim')]
            .every((node) => Number(getComputedStyle(node).opacity) === 1));
          await page.waitForFunction(() => [...document.querySelectorAll('img[src^="img/d/"]')]
            .every((img) => img.complete && img.naturalWidth > 0));
          const state = await readPageState(page);
          assertPageState(state, locales[lang], lang, viewport);
          assert(runtimeErrors.length === 0, `${lang}/${viewport.name}: Runtime errors: ${runtimeErrors.join(' | ')}`);
          if (lang === 'en' && viewport.name === 'mobile') {
            if (options.screenshot !== false) {
              const screenshotPath = path.resolve(options.screenshotPath || path.join(WORKSPACE, '.codex-artifacts', 'root-focus-mobile.png'));
              fs.mkdirSync(path.dirname(screenshotPath), { recursive: true });
              await page.screenshot({ path: screenshotPath, fullPage: true });
            }
            await assertAnalytics(page).catch((error) => {
              throw new Error(`Analytics event verification failed: ${error.message}`);
            });
          }
          results.push({ lang, viewport: viewport.name, ok: true });
        } finally {
          await context.close();
        }
      }
    }
    if (options.checkLinks !== false) {
      const context = await browser.newContext();
      try {
        await assertHealthyLinks(context, origin);
      } finally {
        await context.close();
      }
    }
    return { ok: true, origin, checks: results.length, languages: languages.length, viewports: viewports.map((item) => item.name), links: options.checkLinks === false ? 0 : HEALTH_PATHS.length };
  } finally {
    await browser.close();
    if (ownServer) await ownServer.close();
  }
}

function parseArgs(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (/^https?:\/\//.test(arg)) options.origin = arg.replace(/\/$/, '');
    else if (arg === '--origin') options.origin = argv[++index].replace(/\/$/, '');
    else if (arg === '--root-dir') options.rootDir = argv[++index];
    else if (arg === '--projects-dir') options.projectsDir = argv[++index];
    else if (arg === '--no-links') options.checkLinks = false;
    else if (arg === '--no-screenshot') options.screenshot = false;
    else if (arg === '--help' || arg === '-h') {
      console.log('Usage: node scripts/verify-root-focus.js [origin] [--root-dir path] [--projects-dir path] [--no-links] [--no-screenshot]');
      process.exit(0);
    } else throw new Error(`Unknown argument: ${arg}`);
  }
  return options;
}

if (require.main === module) {
  verifyRootFocus(parseArgs(process.argv.slice(2)))
    .then((result) => console.log(JSON.stringify(result, null, 2)))
    .catch((error) => {
      console.error(error.stack || error.message);
      process.exit(1);
    });
}

module.exports = { LANGS, verifyRootFocus };
