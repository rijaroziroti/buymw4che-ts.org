/**
 * Keyword gap matrix: P1 targets + route focus cross-walk.
 * Run: node scripts/export-keyword-matrix.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSeoFromTs } from './parse-page-seo.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'docs', 'keyword-matrix.csv');

/** P1 gaps from competitor research (CoD4 primary intent). */
const P1_GAPS = [
  { keyword: 'cod4x cheats', url: '/products/mw4-cheats/lite/', source: 'codehook / community' },
  { keyword: 'cod4x hacks', url: '/blog/use-codes/', source: 'codehook cod4x compatible' },
  { keyword: 'cod4 promod esp', url: '/blog/mw4-esp-explained/', source: 'competitive promod' },
  { keyword: 'promod cheats cod4', url: '/blog/mw4-esp-explained/', source: 'competitive promod' },
  { keyword: 'punkbuster cod4 cheats', url: '/status/', source: 'MPGH / PB kicks' },
  { keyword: 'vac cod4', url: '/faq/', source: 'Steam CoD4' },
  { keyword: 'steam cod4 cheats', url: '/', source: 'whatwhatboy / steam' },
  { keyword: 'iw3 cheats', url: '/', source: 'classic IW3' },
  { keyword: 'cod4 wallhack chams', url: '/blog/mw4-wallhack-guide/', source: 'codehook chams' },
  { keyword: 'external cod4 cheat', url: '/blog/compare-mw4-cheats/', source: 'kernaim external' },
  { keyword: 'closet cheat cod4', url: '/products/mw4-cheats/pro/', source: 'competitor closet wording' },
  { keyword: 'cheap cod4 cheats', url: '/products/mw4-cheats/', source: 'price intent' },
  { keyword: 'humanized aimbot cod4', url: '/products/mw4-cheats/pro/', source: 'kernaim / ancient' },
  { keyword: '2d radar cod4', url: '/products/mw4-cheats/lite/', source: 'competitor feature lists' },
  { keyword: 'cod4 snd esp', url: '/products/mw4-cheats/lite/', source: 'mode-specific' },
];

function escapeCsv(v) {
  const s = String(v ?? '');
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

const seoRows = new Map();
for (const row of [
  ...parseSeoFromTs('src/config/pageSeo.ts'),
  ...parseSeoFromTs('src/config/pageSeoBlog.ts'),
  ...parseSeoFromTs('src/config/pageSeoForum.ts'),
]) {
  seoRows.set(row.route, row);
}

const lines = [
  'keyword,intent,target_url,in_seo_keywords,competitor_source,title_on_url,h1_on_url',
];

for (const row of P1_GAPS) {
  const seo = seoRows.get(row.url) ?? {};
  const combined = `${seo.title ?? ''} ${seo.description ?? ''} ${seo.h1 ?? ''}`.toLowerCase();
  const inBody = combined.includes(row.keyword.toLowerCase().split(' ')[0]);
  lines.push(
    [
      escapeCsv(row.keyword),
      'commercial_or_info',
      escapeCsv(row.url),
      'routed_in_seoKeywords',
      escapeCsv(row.source),
      escapeCsv(seo.title ?? ''),
      escapeCsv(seo.h1 ?? ''),
    ].join(','),
  );
}

const p1 = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/keyword-p1-gaps.json'), 'utf8'));
for (const item of p1.p1 ?? []) {
  const seo = seoRows.get(item.url) ?? {};
  lines.push(
    [
      escapeCsv(item.keyword),
      escapeCsv(item.intent ?? 'commercial'),
      escapeCsv(item.url),
      'p1_json',
      'site_p1',
      escapeCsv(seo.title ?? ''),
      escapeCsv(seo.h1 ?? ''),
    ].join(','),
  );
}

fs.writeFileSync(OUT, `${lines.join('\n')}\n`, 'utf8');
console.log(`Wrote ${lines.length - 1} rows to ${path.relative(ROOT, OUT)}`);