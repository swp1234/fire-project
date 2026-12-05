#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PORTAL_DIR = path.join(ROOT, 'projects', 'portal');
const BLOG_DIR = path.join(PORTAL_DIR, 'blog');
const SITEMAP_PATH = path.join(BLOG_DIR, 'sitemap.xml');
const INDEX_OUT = path.join(PORTAL_DIR, 'js', 'focused-guides-index.json');

const FEED_LOCALES = ['en', 'ko', 'ja', 'zh', 'de', 'fr'];
const FEED_META = {
  all: {
    title: 'DopaBrain Behavioral Psychology & Cognitive Guides',
    desc: 'Evidence-informed self-reflection guides, impulse breakers, and browser-private mental wellness tools across 12 languages.',
    link: 'https://dopabrain.com/portal/blog/',
    self: 'https://dopabrain.com/portal/blog/feed.xml',
    lang: 'en',
  },
  en: {
    title: 'DopaBrain English Guides — Stress, HSP, Attachment & Focus',
    desc: 'Free browser-private mental wellness guides, behavioral psychology explainers, and interactive self-checks.',
    link: 'https://dopabrain.com/portal/blog/en/',
    self: 'https://dopabrain.com/portal/blog/en/feed.xml',
    lang: 'en',
  },
  ko: {
    title: 'DopaBrain 한국어 심리·집중·멘탈 웰니스 가이드',
    desc: '스트레스, HSP 민감성, 애착 유형, 도파민 리셋과 무료 브라우저 자가점검 가이드.',
    link: 'https://dopabrain.com/portal/blog/ko/',
    self: 'https://dopabrain.com/portal/blog/ko/feed.xml',
    lang: 'ko',
  },
  ja: {
    title: 'DopaBrain 日本語メンタル・集中・セルフケアガイド',
    desc: 'ストレス対策、HSP、愛着スタイル、ドーパミンリセットの無料ブラウザ完結ガイド。',
    link: 'https://dopabrain.com/portal/blog/ja/',
    self: 'https://dopabrain.com/portal/blog/ja/feed.xml',
    lang: 'ja',
  },
  zh: {
    title: 'DopaBrain 简体中文心理觉察与专注力指南',
    desc: '压力管理、高敏感特质、依恋模式与多巴胺重置的免费浏览器私密自测指南。',
    link: 'https://dopabrain.com/portal/blog/zh/',
    self: 'https://dopabrain.com/portal/blog/zh/feed.xml',
    lang: 'zh-CN',
  },
  de: {
    title: 'DopaBrain Deutsch — Stress, HSP, Fokus & Psychologie-Guides',
    desc: 'Kostenlose, browser-private Selbstreflexions-Guides zu Stress, Burnout, ADHS-Fokus und Bindungsmustern.',
    link: 'https://dopabrain.com/portal/blog/de/',
    self: 'https://dopabrain.com/portal/blog/de/feed.xml',
    lang: 'de',
  },
  fr: {
    title: 'DopaBrain Français — Guides Psychologie, Stress & Concentration',
    desc: 'Guides gratuits et confidentiels sur le stress, l’hypersensibilité (HSP), l’attachement et le focus.',
    link: 'https://dopabrain.com/portal/blog/fr/',
    self: 'https://dopabrain.com/portal/blog/fr/feed.xml',
    lang: 'fr',
  },
};

function decodeEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function classifyTopic(rel) {
  const s = rel.toLowerCase();
  if (/stress|burnout|exhaustion|fatigue|somatic/.test(s)) return 'stress';
  if (/hsp|sensory|empath/.test(s)) return 'hsp';
  if (/attachment|abandonment|gaslighting|codependency|people-pleasing|fawn|boundaries|red-flag|toxic|mbti|love|dating|relationship/.test(s)) return 'rel';
  if (/anxiety|panic|rsd|rejection|trauma|hypervigilance|flashback|numbness|overthink|rumination|daydream|shadow|inner-child|compassion|sabotage|perfection/.test(s)) return 'anxiety';
  if (/dopamine|adhd|procrast|focus|decision|habit|doom|sleep|crypto|meme-coin|shortform|future-self/.test(s)) return 'focus';
  return 'brain';
}

function toRfc2822(dateStr) {
  const d = /^\d{4}-\d{2}-\d{2}$/.test(dateStr || '') ? new Date(`${dateStr}T09:00:00Z`) : new Date('2026-12-05T09:00:00Z');
  return Number.isNaN(d.getTime()) ? 'Sat, 05 Dec 2026 09:00:00 GMT' : d.toUTCString();
}

function renderRss(meta, items) {
  const latestPub = items.length ? toRfc2822(items[0].date) : toRfc2822('2026-12-05');
  const rows = items
    .map(
      (it) => `    <item>
      <title>${escapeXml(it.title)}</title>
      <link>${escapeXml(it.url)}</link>
      <guid isPermaLink="true">${escapeXml(it.url)}</guid>
      <pubDate>${toRfc2822(it.date)}</pubDate>
      <description>${escapeXml(it.desc)}</description>
      <category>${escapeXml(it.group)}</category>
    </item>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(meta.title)}</title>
    <link>${escapeXml(meta.link)}</link>
    <description>${escapeXml(meta.desc)}</description>
    <language>${escapeXml(meta.lang)}</language>
    <lastBuildDate>${latestPub}</lastBuildDate>
    <atom:link href="${escapeXml(meta.self)}" rel="self" type="application/rss+xml" />
${rows}
  </channel>
</rss>
`;
}

function main() {
  const sm = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const urlBlocks = [...sm.matchAll(/<url>([\s\S]*?)<\/url>/g)];
  const entries = [];

  for (const m of urlBlocks) {
    const block = m[1];
    const loc = (block.match(/<loc>(.*?)<\/loc>/) || [])[1];
    if (!loc) continue;
    const lastmod = (block.match(/<lastmod>(.*?)<\/lastmod>/) || [])[1] || '';
    const rel = loc.replace('https://dopabrain.com/portal/blog/', '');
    const fp = path.join(BLOG_DIR, rel);
    if (!fs.existsSync(fp)) continue;

    const html = fs.readFileSync(fp, 'utf8');
    const rawTitle = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || rel;
    const title = decodeEntities(rawTitle).replace(/\s*[|\-–—]\s*DopaBrain\s*$/i, '').trim();
    const rawDesc =
      (html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([\s\S]*?)["']/i) || [])[1] ||
      (html.match(/<meta[^>]*content=["']([\s\S]*?)["'][^>]*name=["']description["']/i) || [])[1] ||
      title;
    const desc = decodeEntities(rawDesc);
    const dm = (html.match(/<meta[^>]*name=["']dateModified["'][^>]*content=["'](\d{4}-\d{2}-\d{2})["']/i) || [])[1] || lastmod || '2026-11-15';
    const langMatch = rel.match(/^([a-z]{2})\//);
    const locale = langMatch ? langMatch[1] : ((html.match(/<html[^>]*\blang=["']([a-z]{2})/i) || [])[1] || 'ko');
    const group = classifyTopic(rel);

    entries.push({
      locale,
      rel,
      url: loc,
      title,
      desc,
      date: dm,
      group,
    });
  }

  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date) || a.rel.localeCompare(b.rel));

  // 1. Write root blog RSS feed (top 60 newest)
  const writtenFeeds = [];
  const mainFeedPath = path.join(BLOG_DIR, 'feed.xml');
  fs.writeFileSync(mainFeedPath, renderRss(FEED_META.all, sorted.slice(0, 60)), 'utf8');
  writtenFeeds.push('feed.xml');

  // 2. Write per-locale RSS feeds
  for (const loc of FEED_LOCALES) {
    const locItems = sorted.filter((e) => e.locale === loc);
    const locFeedPath = path.join(BLOG_DIR, loc, 'feed.xml');
    fs.writeFileSync(locFeedPath, renderRss(FEED_META[loc], locItems), 'utf8');
    writtenFeeds.push(`${loc}/feed.xml (${locItems.length})`);
  }

  // 3. Write compact index JSON for #bmNextGuides
  const compactIndex = sorted.map((e) => ({ l: e.locale, u: e.rel, t: e.title, g: e.group }));
  fs.writeFileSync(INDEX_OUT, JSON.stringify(compactIndex), 'utf8');

  console.log(
    JSON.stringify(
      {
        totalIndexed: compactIndex.length,
        indexBytes: fs.statSync(INDEX_OUT).size,
        feeds: writtenFeeds,
      },
      null,
      2
    )
  );
}

main();
