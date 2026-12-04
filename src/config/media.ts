/** Canonical MW4 hero imagery — Supabase library mirrored under /images/hero/carousel/. */
const HERO_CAROUSEL_BASE = '/images/hero/carousel';

export const MW4_HERO_IMAGES = [
  `${HERO_CAROUSEL_BASE}/mw4-xylo-external-01.webp`,
  `${HERO_CAROUSEL_BASE}/mw4-xylo-external-02.webp`,
  `${HERO_CAROUSEL_BASE}/mw4-xylo-external-03.webp`,
  `${HERO_CAROUSEL_BASE}/mw4-xylo-external-04.webp`,
  `${HERO_CAROUSEL_BASE}/mw4-arcane-s1.webp`,
  `${HERO_CAROUSEL_BASE}/mw4-arcane-s3.webp`,
  `${HERO_CAROUSEL_BASE}/mw4-modern-warfare-04.webp`,
  `${HERO_CAROUSEL_BASE}/mw4-modern-warfare-03.webp`,
  `${HERO_CAROUSEL_BASE}/mw4-modern-warfare-06.webp`,
] as const;

/** Local hero asset (optional blog/OG pool). */
export const MW4_HERO_LOCAL_GAMEPLAY = '/images/hero/mw4-gameplay-shot.png';

/** @deprecated Use MW4_HERO_IMAGES — kept for productGallery import name. */
export const MW4_HERO_IMAGES_LEGACY = MW4_HERO_IMAGES;

/** Pool for blog fallbacks — cycles hero carousel library. */
export const MW4_MEDIA_URLS: readonly string[] = [...MW4_HERO_IMAGES];

/** Blog cards & article heroes — stable screenshot per slug from hero library. */
export function resolveBlogPostImage(slug: string): string {
  return mw4BlogImageForSlug(slug);
}

export interface HeroCarouselSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Homepage hero carousel — external MW4 cheat & gameplay screenshots (16:9). */
export const HERO_CAROUSEL_SLIDES: HeroCarouselSlide[] = [
  {
    src: MW4_HERO_IMAGES[0]!,
    alt: 'External CoD4 PC cheat overlay with ESP and radar on live gameplay',
    caption: 'External loader',
    captionDesc: 'External stack for Steam CoD4—ESP and radar with a desktop loader, not a 2026 MW Ricochet client.',
  },
  {
    src: MW4_HERO_IMAGES[1]!,
    alt: 'MW4 cheats menu and overlay toggles on a multiplayer match',
    caption: 'Live match overlay',
    captionDesc: 'Readable player boxes and distance tags when the lobby gets busy.',
  },
  {
    src: MW4_HERO_IMAGES[2]!,
    alt: 'MW4 ESP and aim modules active during infantry combat',
    caption: 'ESP in combat',
    captionDesc: 'See pushes and flanks before you wide-swing a corner.',
  },
  {
    src: MW4_HERO_IMAGES[3]!,
    alt: 'MW4 cheat feature showcase with radar and combat assists',
    caption: 'Full module stack',
    captionDesc: 'Lite awareness or Pro aim—toggle modules from one desktop loader.',
  },
  {
    src: MW4_HERO_IMAGES[4]!,
    alt: 'Call of Duty MW4 season gameplay with tactical HUD',
    caption: 'Season-ready',
    captionDesc: 'Built patch-first—check buymw4cheats.org status before you queue.',
  },
  {
    src: MW4_HERO_IMAGES[5]!,
    alt: 'MW4 multiplayer screenshot with overlay-friendly framing',
    caption: 'Multiplayer view',
    captionDesc: '16:9 shots tuned for stream-proof and OBS capture testing.',
  },
  {
    src: MW4_HERO_IMAGES[6]!,
    alt: 'Modern Warfare IV PC gameplay screenshot for MW4 cheats',
    caption: 'CoD4 on PC',
    captionDesc: 'Windows 10 and 11—public servers, SND, and promod mixes.',
  },
  {
    src: MW4_HERO_IMAGES[7]!,
    alt: 'MW4 open map fight with awareness overlay framing',
    caption: 'Map control',
    captionDesc: 'Radar filters and pickup markers for rotate timing.',
  },
  {
    src: MW4_HERO_IMAGES[8]!,
    alt: 'MW4 high-action firefight screenshot with cheat-ready HUD',
    caption: 'Close-quarters',
    captionDesc: 'Pro smoothing and recoil profiles when fights stack up.',
  },
];

/** LCP preload + default OG/social preview (first hero slide). */
export const PRIMARY_HERO_IMAGE = MW4_HERO_IMAGES[0]!;

/** ESP-heavy shot for pages that want cheat-overlay art in OG cards. */
export const OG_ESP_HERO_IMAGE = MW4_HERO_IMAGES[2]!;

/** Stable cover per blog slug (cycles hero library). */
export function mw4BlogImageForSlug(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  const index = hash % MW4_MEDIA_URLS.length;
  return MW4_MEDIA_URLS[index]!;
}

/** @deprecated Use mw4BlogImageForSlug */
export function mw4CoverForSlug(slug: string): string {
  return mw4BlogImageForSlug(slug);
}