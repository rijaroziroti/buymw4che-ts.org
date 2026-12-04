/**
 * Unique titles/descriptions per route (CoD4 MW4–focused, no duplicate SERP copy).
 * Titles ~50–60 chars; descriptions ≤150 chars.
 */

import { BLOG_PAGE_SEO } from './pageSeoBlog';
import { FORUM_PAGE_SEO } from './forumSeo';
import { HOME_HERO_H1 } from './homeCopy';
import type { PageSeoEntry } from './pageSeoTypes';

export type { PageSeoEntry } from './pageSeoTypes';

export const CORE_PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'CoD4 PC Cheats | Buy MW4 ESP & Aim',
    description:
      'Buy CoD4 hacks for Steam and cod4x: Lite multihack ESP and radar, or Pro aim. Check PunkBuster and VAC status, then checkout.',
    h1: HOME_HERO_H1,
  },
  '/products/mw4-cheats/': {
    title: 'Buy MW4 Cheats | Lite, Pro & DMA',
    description:
      'Shop CoD4 cheats: Lite ESP and radar, or Pro with soft aim. Compare tiers and honest pricing—utilities checkout separately.',
    h1: 'Buy MW4 Cheats: Spoofer, Skin & Cloud DMA',
  },
  '/products/mw4-cheats/lite/': {
    title: 'CoD4x Multihack ESP | MW4 Lite Tier',
    description:
      'CoD4x multihack ESP: player boxes, 2D radar, and bomb-site callouts on Steam CoD4. Lite awareness tier—check status before you queue.',
    h1: 'CoD4 Wallhack & Player ESP (MW4 Lite)',
  },
  '/products/mw4-cheats/pro/': {
    title: 'CoD4 Aimbot & ESP | MW4 Pro',
    description:
      'Everything in Lite plus humanized aim, triggerbot, and recoil macros. Built for pub Search and Destroy and Team Deathmatch.',
    h1: 'CoD4 Aimbot & No Recoil (MW4 Pro)',
  },
  '/products/mw4-cheats/hwid-spoofer/': {
    title: 'CoD4 HWID Spoofer | VAC Hardware',
    description:
      'New CoD4 accounts fail only on one PC? Hardware may be flagged. Portal walkthrough for Windows 10/11. Not for account-only bans.',
    h1: 'MW4 HWID Spoofer for VAC Hardware Flags',
  },
  '/products/mw4-cheats/ugc/': {
    title: 'CoD4 Ban Appeals | MW4 UGC Tool',
    description:
      'Organize VAC or platform appeals with templates and notes. UGC helps you file evidence. It does not guarantee an unban.',
    h1: 'MW4 UGC: Ban Appeal Workspace for CoD4',
  },
  '/products/mw4-cheats/unlock-all/': {
    title: 'CoD4 Camo Preview | Loadout Utility',
    description:
      'Preview weapon skins and emotes on your screen only. Teammates still see your real loadout. Cosmetic utility, not combat tiers.',
    h1: 'CoD4 Skin Changer: Local Camo & Loadout Preview',
  },
  '/products/mw4-cheats/cloud-dma/': {
    title: 'CoD4 DMA vs External | Cloud Setup',
    description:
      'DMA card onboarding vs our external Lite/Pro loader. Second-PC radar path for buyers who need hardware isolation.',
    h1: 'CoD4 DMA vs External: Cloud Card & Second-PC Radar',
  },
  '/products/mw4-cheats/utilities/': {
    title: 'CoD4 Cheat Utilities | HWID & Skins',
    description:
      'Compare HWID spoofer, UGC appeals, camo preview, and Cloud DMA on one hub. Pick the tool that matches your ban or cosmetic goal.',
    h1: 'CoD4 Cheat Utilities: HWID, UGC & Skin Preview',
  },
  '/blog/': {
    title: 'CoD4 Cheat Guides | MW4 Setup & ESP',
    description:
      'Call of Duty 4 (2007) PC: loader setup, Lite vs Pro, patch-day notes. Long-form guides—not Ricochet or 2026 MW titles.',
    h1: 'CoD4 Cheat Guides: Loader, ESP & Aim (2007 PC)',
  },
  '/forum/': {
    title: 'CoD4 Cheats Forum | MW4 Q&A Board',
    description:
      'Short buyer Q&A on Windows setup, presets, and post-patch status. For full guides, use the blog pillars.',
    h1: 'CoD4 Cheats Forum: Quick ESP & Loader Q&A',
  },
  '/reviews/': {
    title: 'MW4 Cheats Reviews | Buyer Ratings',
    description:
      'Ratings for Lite, Pro, HWID spoofer, UGC, and camo tools. See how buyers handled setup and downtime before you pay.',
    h1: 'MW4 Cheats Reviews: Lite, Pro & Utility Ratings',
  },
  '/faq/': {
    title: 'MW4 Cheats FAQ | VAC & Loader',
    description:
      'Ban risk, loader order, Lite vs Pro, and what unlocks in the portal after checkout. Read this before you buy CoD4 cheats.',
    h1: 'MW4 Cheats FAQ: VAC, Loader Order & Tiers',
  },
  '/terms/': {
    title: 'MW4 Cheats Terms of Sale',
    description:
      'License rules, refunds, personal-use limits, and ban-risk notes for purchases on buymw4cheats.org.',
    h1: 'Terms of Sale — CoD4 Cheat Licenses',
  },
  '/about/': {
    title: 'About MW4 Cheats | buymw4cheats.org',
    description:
      'What we sell for CoD4 PC, how loader status updates after patches, and where to get help once your portal opens.',
    h1: 'About buymw4cheats.org: MW4 Cheats & Live Status',
  },
  '/brand/': {
    title: 'MW4 Cheats Brand Kit | Logos',
    description:
      'Logos, canonical URLs, and citation rules for reviews and partners linking to buymw4cheats.org guides.',
    h1: 'Brand Kit — Link to buymw4cheats.org',
  },
  '/support/': {
    title: 'MW4 Cheat Support | Loader Help',
    description:
      'Open a ticket with order ID, Windows build, and error screenshots. Links to status, setup guides, and tier pages.',
    h1: 'MW4 Cheat Support: Loader & PunkBuster Help',
  },
  '/status/': {
    title: 'CoD4 Cheat Status 2026 | Live Build',
    description:
      'Lite, Pro, and utility build status after CoD4 patches. PunkBuster and VAC context—green means we shipped a build, not ban immunity.',
    h1: 'CoD4 Cheat Status: Is Lite or Pro Online Today?',
  },
  '/privacy/': {
    title: 'Privacy Policy | buymw4cheats.org',
    description:
      'Cookies, analytics, support tickets, and checkout partner handling on buymw4cheats.org.',
    h1: 'Privacy Policy — Data on buymw4cheats.org',
  },
  '/404/': {
    title: 'Page Not Found | MW4 Cheats',
    description:
      'That link is missing. Head home, check live status, or open support for loader and ESP help on buymw4cheats.org.',
    h1: 'Page Not Found: Back to MW4 Cheats',
  },
  '/go/mw4/': {
    title: 'Checkout MW4 Lite or Pro',
    description:
      'Secure partner checkout for CoD4 combat tiers. Payment unlocks the buyer portal, loader, and setup guide on PC.',
    h1: 'Checkout — MW4 Lite & Pro Access',
  },
  '/go/skin-changer/': {
    title: 'Checkout CoD4 Camo Preview',
    description:
      'Pay for the loadout preview utility. Local cosmetics only. Portal access starts after the partner confirms payment.',
    h1: 'Checkout — CoD4 Loadout Preview',
  },
  '/go/hwid-spoofer/': {
    title: 'Checkout CoD4 HWID Spoofer',
    description:
      'Hardware-ban utility checkout. Use when fresh accounts fail on one machine. Portal walkthrough ships after payment.',
    h1: 'Checkout — MW4 HWID Spoofer',
  },
  '/go/ugc/': {
    title: 'Checkout MW4 UGC Tool',
    description:
      'UGC appeal workspace checkout. Templates land in the portal; outcomes still depend on VAC and platform review.',
    h1: 'Checkout — MW4 UGC Tool',
  },
  '/go/cloud-dma/': {
    title: 'Checkout CoD4 Cloud DMA',
    description:
      'Cloud DMA onboarding checkout, separate from Lite and Pro. Compatibility scan begins in the portal after payment.',
    h1: 'Checkout — CoD4 Cloud DMA',
  },
};

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  ...CORE_PAGE_SEO,
  ...BLOG_PAGE_SEO,
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  const path = normalizeSeoPath(pathname);
  return PAGE_SEO[path] ?? FORUM_PAGE_SEO[path];
}

/** Primary on-page H1 aligned with route SEO (single source of truth). */
export function getPageH1(pathname: string, fallback: string): string {
  return getPageSeoEntry(pathname)?.h1 ?? fallback;
}