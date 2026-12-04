/**
 * Target search phrases for CoD4 (2007) PC — competitor research + on-page synonyms.
 * Primary intent: cod4 / cod4x / promod / VAC / PunkBuster (not EAC/Ricochet).
 */
import { normalizeSeoPath } from './pageSeo';

/** CoD4-accurate competitor + SERP terms. */
const COMPETITOR_SERP_PRIORITY_KEYWORDS = [
  'cod4 cheats',
  'MW4 cheats',
  'buy cod4 cheats',
  'buy MW4 cheats',
  'best MW4 cheats 2026',
  'cod4 cheats undetected',
  'undetected MW4 cheats',
  'cod4 esp',
  'cod4 wallhack',
  'CoD4 map hack',
  'player esp cod4',
  'cod4 skeleton esp',
  'cod4 health esp',
  'health bar esp cod4',
  'cod4 radar hack',
  '2d radar cod4',
  'cod4 radar overlay',
  'cod4 weapon esp',
  'supply esp cod4',
  'cod4 grenade esp',
  'cod4 aimbot',
  'cod4 soft aim',
  'soft aim cod4',
  'cod4 silent aim',
  'silent aim cod4',
  'bone aim cod4',
  'aimbot smoothing cod4',
  'cod4 triggerbot',
  'CoD4 no recoil',
  'no recoil mw4',
  'cod4 recoil control',
  'cod4 movement assist',
  'cod4 external cheat',
  'external loader cod4',
  'closet cheat cod4',
  'cod4 dma cheat',
  'cod4 dma cheats',
  'cod4 hwid spoofer',
  'cod4 hwid ban',
  'cod4 anti cheat',
  'punkbuster cod4 cheats',
  'vac cod4',
  'cod4 ban risk',
  'cod4 cheat status',
  'patch-ready MW4 cheats',
  'cod4 loader setup',
  'how to get MW4 cheats',
  'MW4 cheats lite vs pro',
  'compare MW4 cheats',
  'cod4 hack price',
  'cod4 cheats price',
  'cheap cod4 cheats',
  'cod4 stream proof',
  'MW4 cheats reviews',
  'cod4 cheat forum',
  'cod4 pc cheats',
  'cod4 steam cheats',
  'cod4x cheats',
  'cod4x hacks',
  'cod4 promod esp',
  'promod cheats cod4',
  'iw3 cheats',
] as const;

/** High-intent competitor phrases (commercial + feature); merged via uniqueKeywords(). */
const HIGH_INTENT_COMPETITOR_KEYWORDS = [
  'buy cod4 hacks',
  'cod4 hacks',
  'undetected cod4 cheats',
  'cod4x multihack',
  'cod4 cheats for sale',
  'best cod4 hacks',
  'top cod4 cheats',
  'call of duty 4 modern warfare cheats',
  'call of duty 4 cheats pc',
  'cod4 esp and aimbot',
  'cod4 wallhack and aimbot',
  'cod4 hacks with radar',
  'cod4 wallhack download',
  'iw3mp cheat',
  'cod4 public server cheats',
  'cheap mw4 hacks',
  'buy mw4 hacks',
  'cod4 injector',
  'premium cod4 cheats',
  'cod4x cheat undetected',
  'codehook alternative',
  'monthly cod4 cheat',
  'cod4 cheat seller',
  'mw4 aimbot buy',
  'mw4 esp buy',
  'stream proof cod4 cheat',
  'cod4 hack undetected 2026',
  'cod4 multihack',
  'magnetic aim cod4',
  'rage aimbot cod4',
  'legit aimbot cod4',
  'humanized aim cod4',
  'softaim cod4',
  'silentaim cod4',
  'auto wall cod4',
  'headshot aimbot cod4',
  'visible only aimbot cod4',
  'fov circle aimbot cod4',
  'aim smoothing cod4',
  'prediction aimbot cod4',
  'cod4 bone selection aimbot',
  'trigger bot cod4',
  'promod hack',
  'promod aimbot',
  'cod4 ranked cheats',
  'cod4 league hack',
  'fps anticheat cod4',
  'punkbuster bypass cod4',
  'vac bypass cod4',
  'pb proof cod4 cheats',
] as const;

const GAP_AND_COMPETITOR_KEYWORDS = [
  'cod4 box esp',
  'cod4 soft aim settings',
  'cod4 aimbot smoothing public servers',
  'CoD4 anticheat updates',
  'humanized aimbot cod4',
  'prediction aim cod4',
  'cod4 wallhack chams',
  'cod4 chams',
  'cod4 snaplines',
] as const;

const COMPETITOR_2026_GAP_KEYWORDS = [
  'cod4 wallhack esp',
  'cod4 player esp',
  'cod4 enemy esp',
  'cod4 web radar',
  'web radar cod4',
  'cod4 dma vs external',
  'dma card cod4',
  'second pc radar',
  'cod4 bomb site esp',
  'cod4 objective esp',
  'cod4 snd esp',
  'cod4 multiplayer esp',
  'undetected MW4 cheats 2026',
  'cod4 streamproof menu',
  'obs safe cod4',
  'cod4 no spread',
  'hwid ban cod4 recovery',
] as const;

const HIGH_PRIORITY_KEYWORDS = [
  'best MW4 cheats 2026',
  'MW4 cheats lite vs pro',
  'MW4 cheats price',
  'skeleton esp cod4',
  'cod4 radar',
  'cod4 script',
  'cod4 scripts',
  'cod4 movement assist',
  'cod4 skin changer',
  'cod4 unlock all',
  'MW4 cheats reviews',
] as const;

const USER_REQUESTED_KEYWORDS = [
  'cod4 movement macro',
  'cod4 recoil control macros',
  'CoD4 ESP',
  'MW4 radar overlay',
  'cod4 patch day scripts',
  'cod4 competitive scripts',
  'how to get CoD4 scripts',
  'cod4 cheat ban risk',
  'cod4 external scripts',
  'cod4 cheat discussion',
  'cod4 cheat updates',
  'cod4 security discussions',
  'CoD4 script reviews',
  'cod4 cheat troubleshooting',
] as const;

const COMPETITOR_AND_FEATURE_KEYWORDS = [
  'MW4 cheats 2026',
  'CoD4 scripts',
  'MW4 cheats patch-ready',
  'best MW4 cheats',
  'visual only cod4 cheat',
  'loadout esp cod4',
  'enemy player esp',
  'dma cheats cod4',
  'external cheat cod4',
  'cod4 hack status',
  'hwid ban cod4',
  'MW4 cheats public servers',
  'cheap MW4 cheats',
  'cod4 clan tag esp',
  'cod4 esp public servers',
] as const;

const SERP_PRIORITY_KEYWORDS = [
  'MW4 cheats setup',
  'MW4 cheats comparison',
  'map hack CoD4',
  'streamproof CoD4',
  'MW4 cheats setup guide',
] as const;

const LEGACY_HACKS_KEYWORDS = [
  'buy CoD4 scripts',
  'patch-ready esp',
  'cod4 lite hacks',
  'cod4 pro hacks',
  'player esp',
  'skeleton esp',
  'fov hack',
  'target priority',
  'stream-proof overlay',
  'external loader',
  'hwid spoofer',
  'ugc recovery',
  'skin changer',
  'cloud dma',
] as const;

const ALL_KEYWORD_SET = [
  ...COMPETITOR_SERP_PRIORITY_KEYWORDS,
  ...HIGH_INTENT_COMPETITOR_KEYWORDS,
  ...GAP_AND_COMPETITOR_KEYWORDS,
  ...COMPETITOR_2026_GAP_KEYWORDS,
  ...HIGH_PRIORITY_KEYWORDS,
  ...USER_REQUESTED_KEYWORDS,
  ...SERP_PRIORITY_KEYWORDS,
  ...COMPETITOR_AND_FEATURE_KEYWORDS,
  ...LEGACY_HACKS_KEYWORDS,
];

function uniqueKeywords(list: readonly string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const phrase of list) {
    const key = phrase.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(phrase.trim());
  }
  return out;
}

export const SITE_SEO_KEYWORDS = uniqueKeywords(ALL_KEYWORD_SET).join(', ');

/** Primary synonym line for JSON-LD / marketing copy. */
export const SITE_SEO_PHRASE =
  'CoD4 cheats and CoD4 scripts. ESP, radar, forum, patch updates, PunkBuster & VAC notes, feature comparison.';

/** Route-specific focus terms (merged with a short global tail). */
const ROUTE_KEYWORD_FOCUS: Record<string, readonly string[]> = {
  '/': [
    'buy cod4 hacks',
    'cod4 hacks',
    'call of duty 4 modern warfare cheats',
    'call of duty 4 cheats pc',
    'buy cod4 cheats',
    'best MW4 cheats 2026',
    'codehook alternative',
    'cod4 pc cheats',
    'steam cod4 cheats',
    'iw3 cheats',
    'cod4 esp and aimbot',
    'buymw4cheats.org',
  ],
  '/products/mw4-cheats/': [
    'cod4 cheats for sale',
    'premium cod4 cheats',
    'cheap mw4 hacks',
    'buy mw4 hacks',
    'top cod4 cheats',
    'monthly cod4 cheat',
    'cod4 cheat seller',
    'compare MW4 cheats',
    'cheap cod4 cheats',
    'MW4 cheats lite vs pro',
    'cod4 dma vs external',
    'best cod4 hacks',
  ],
  '/products/mw4-cheats/lite/': [
    'cod4x multihack',
    'cod4 multihack',
    'cod4 public server cheats',
    'cod4 hacks with radar',
    'mw4 esp buy',
    'cod4 esp and aimbot',
    'cod4x cheats',
    'player esp cod4',
    '2d radar cod4',
    'cod4 wallhack',
    'cod4 bomb site esp',
    'cod4 snd esp',
  ],
  '/products/mw4-cheats/pro/': [
    'mw4 aimbot buy',
    'cod4 aimbot',
    'cod4 wallhack and aimbot',
    'humanized aimbot cod4',
    'humanized aim cod4',
    'soft aim cod4',
    'cod4 silent aim',
    'cod4 triggerbot',
    'trigger bot cod4',
    'closet cheat cod4',
    'legit aimbot cod4',
    'prediction aimbot cod4',
  ],
  '/products/mw4-cheats/hwid-spoofer/': [
    'cod4 hwid spoofer',
    'cod4 hwid ban',
    'hwid ban cod4 recovery',
  ],
  '/products/mw4-cheats/unlock-all/': [
    'cod4 skin changer',
    'cod4 unlock all',
  ],
  '/products/mw4-cheats/cloud-dma/': [
    'cod4 dma cheats',
    'cod4 dma vs external',
    'cod4 external cheat',
    'dma card cod4',
    'second pc radar',
    'cod4 web radar',
  ],
  '/faq/': [
    'MW4 cheats faq',
    'vac cod4',
    'cod4 ban risk',
    'punkbuster cod4 cheats',
    'cod4 cheat troubleshooting',
    'cod4 hack price',
  ],
  '/blog/': [
    'cod4 loader setup',
    'how to get MW4 cheats',
    'compare MW4 cheats',
    'cod4 cheat updates',
  ],
  '/forum/': [
    'cod4 cheat forum',
    'cod4 cheat discussion',
    'cod4 security discussions',
  ],
  '/reviews/': [
    'MW4 cheats reviews',
    'CoD4 script reviews',
    'best MW4 cheats 2026',
  ],
  '/support/': [
    'cod4 cheat troubleshooting',
    'cod4 loader setup',
    'cod4 anti cheat',
  ],
  '/status/': [
    'cod4 cheat status',
    'punkbuster cod4 cheats',
    'patch-ready MW4 cheats',
    'vac cod4',
    'cod4 hack undetected 2026',
  ],
  '/blog/stream-proof/': [
    'stream proof cod4 cheat',
    'cod4 stream proof',
    'obs safe cod4',
    'cod4 streamproof menu',
  ],
  '/blog/lite-vs-pro/': [
    'MW4 cheats lite vs pro',
    'lite vs pro MW4 cheats',
  ],
  '/blog/compare-mw4-cheats/': [
    'compare MW4 cheats',
    'cod4 dma vs external',
    'cod4 web radar',
    'external cod4 cheat',
    'buy cod4 cheats',
  ],
  '/blog/mw4-cheats-features/': [
    'cod4 cheats',
    'cod4 hack features',
    'humanized aimbot cod4',
    'cod4 wallhack esp',
    'cod4 promod esp',
  ],
  '/blog/security-patch/': [
    'cod4 patch day cheats',
    'CoD4 anticheat updates',
    'punkbuster cod4 cheats',
    'vac cod4',
  ],
  '/blog/use-codes/': [
    'cod4 injector',
    'cod4 wallhack download',
    'iw3mp cheat',
    'cod4 loader download',
    'cod4x hacks',
  ],
  '/blog/esp/': [
    'cod4 esp',
    'CoD4 map hack',
    'MW4 radar overlay',
    'cod4 box esp',
  ],
  '/blog/mw4-wallhack-guide/': [
    'cod4 weapon esp',
    'cod4 wallhack',
    'cod4 wallhack chams',
    'supply esp cod4',
  ],
  '/blog/mw4-esp-explained/': [
    'promod hack',
    'promod aimbot',
    'cod4 ranked cheats',
    'cod4 league hack',
    'cod4 promod esp',
    'promod cheats cod4',
    'player esp cod4',
    'fps anticheat cod4',
  ],
  '/blog/script/': [
    'aim smoothing cod4',
    'fov circle aimbot cod4',
    'headshot aimbot cod4',
    'auto wall cod4',
    'cod4 soft aim settings',
    'cod4 triggerbot',
    'CoD4 no recoil',
  ],
  '/blog/ban-risk-official/': [
    'cod4 ban risk',
    'vac cod4',
    'punkbuster cod4 cheats',
    'punkbuster bypass cod4',
    'vac bypass cod4',
    'pb proof cod4 cheats',
  ],
  '/go/mw4/': [
    'buy cod4 hacks',
    'buy mw4 hacks',
    'mw4 aimbot buy',
    'buy MW4 cheats',
  ],
};

const META_TAIL = ['buymw4cheats.org', 'cod4 cheats', 'MW4 cheats'] as const;

const META_KEYWORD_LIMIT = 12;

function resolveRouteKeywordFocus(path: string): readonly string[] {
  if (ROUTE_KEYWORD_FOCUS[path]) return ROUTE_KEYWORD_FOCUS[path]!;
  if (path.startsWith('/forum/') && path !== '/forum/') {
    return ROUTE_KEYWORD_FOCUS['/forum/']!;
  }
  if (path.startsWith('/blog/') && path !== '/blog/') {
    const blogFocus = ROUTE_KEYWORD_FOCUS[path];
    if (blogFocus) return blogFocus;
    return ROUTE_KEYWORD_FOCUS['/blog/']!;
  }
  return ROUTE_KEYWORD_FOCUS['/']!;
}

export function getMetaKeywordsForPath(pathname: string): string {
  const path = normalizeSeoPath(pathname);
  const focus = resolveRouteKeywordFocus(path);
  const merged = uniqueKeywords([...focus, ...META_TAIL]);
  return merged.slice(0, META_KEYWORD_LIMIT).join(', ');
}