export const SITE_DOMAIN = 'buymw4cheats.org';
/** Canonical HTTPS origin for sitemaps, IndexNow, and Search Console — must match the live Worker custom domain. */
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const CANONICAL_SITE_ORIGIN = SITE_URL;
/** MW4 mark (MW + gold 4) — footer, brand kit, schema. Regenerate: npm run brand:icons */
export const SITE_LOGO = '/images/brand/mw4-mark.webp';
/** Navbar + mobile sheet. Same mark, height-scaled PNGs. */
export const SITE_MARK_IMAGE = '/brand/mw4-nav-mark.png';
export const SITE_MARK_IMAGE_2X = '/brand/mw4-nav-mark@2x.png';
/** Browser tab / apple-touch / PWA — MW4 mark. Regenerate: npm run brand:icons */
export const SITE_FAVICON_IMAGE = '/favicon-192.png';
/** @deprecated Forum no longer shows a logo tile; kept for legacy imports */
export const FORUM_LOGO = SITE_LOGO;
export const PRODUCT_BASE = '/products/mw4-cheats/';
export const TITLE_PREFIX = 'MW4 Cheats';
export const SUPPORT_EMAIL = `support@${SITE_DOMAIN}`;
/** Support invite for support tickets. Override with PUBLIC_DISCORD_URL. */
export const DISCORD_URL =
  (typeof import.meta !== 'undefined' && (import.meta.env.PUBLIC_DISCORD_URL as string | undefined)?.trim()) ||
  'https://discord.gg/Vu85F8auQS';