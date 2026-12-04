import type { IconName } from '../components/icons/types';

export interface ProductHubToolkitFeature {
  title: string;
  desc: string;
}

export interface ProductHubToolkitCard {
  title: string;
  icon: IconName;
  features: ProductHubToolkitFeature[];
}

export const productHubToolkitEyebrow = 'The full toolkit';

/** Colon title → PageHeading primary + secondary */
export const productHubToolkitTitle = 'What MW4 cheats unlock: combat, ESP & utilities';

export const productHubToolkitSubtitle =
  'Built for CoD4 patch cycles on Windows 10 and 11. Lite and Pro cover awareness, banks & roulette, and aim modules in one combat checkout—utilities stay separate when you need spoofing, appeals, skins, or DMA.';

export const productHubToolkitCards: ProductHubToolkitCard[] = [
  {
    title: 'Combat & aim',
    icon: 'toolkitCombat',
    features: [
      {
        title: 'Humanized aim assist',
        desc: 'Smoothing, bone priority, and FOV gating tuned for pubs, Search and Destroy, and promod scrims.',
      },
      {
        title: 'Recoil & spread profiles',
        desc: 'Per-weapon recoil control and optional spread tweaks without obvious snap.',
      },
      {
        title: 'Triggerbot',
        desc: 'Fire only when your crosshair is on target—with delay and team checks you configure.',
      },
      {
        title: 'Prediction aim',
        desc: 'Lead moving targets on higher ping servers when you enable prediction on Pro.',
      },
    ],
  },
  {
    title: 'Vision & ESP',
    icon: 'toolkitVision',
    features: [
      {
        title: 'Player wallhack',
        desc: 'Boxes, names, distance, and skeleton options so crowded TDM lobbies stay readable.',
      },
      {
        title: 'Pickup & explosive markers',
        desc: 'Weapon pickups, grenades, and claymores flagged before you wide-swing a corner.',
      },
      {
        title: 'Stream-proof mode',
        desc: 'Hide overlay from capture tools while you keep ESP on your own monitor for streams.',
      },
      {
        title: 'Team & distance filters',
        desc: 'Trim noise by ally/enemy, weapon class, and max range per game mode.',
      },
    ],
  },
  {
    title: 'Banks & roulette',
    icon: 'mapHack',
    features: [
      {
        title: 'Bank & roulette markers',
        desc: 'On-map markers for bank and roulette positions included with Lite and Pro checkout.',
      },
      {
        title: 'Roulette HUD',
        desc: 'Phase, countdown, and last results on a compact overlay mid-match.',
      },
      {
        title: 'Betting helpers',
        desc: 'Optional Pro-side helpers for timing bets—toggle off when you only want markers.',
      },
      {
        title: 'Mode notes',
        desc: 'See the roulette guide and full module list for server-specific behavior.',
      },
    ],
  },
  {
    title: 'Radar & awareness',
    icon: 'toolkitRadar',
    features: [
      {
        title: '2D radar overlay',
        desc: 'Minimap-style pings with rotation and scale that match your HUD size.',
      },
      {
        title: 'FOV & objective cues',
        desc: 'Widen FOV and surface bomb sites, flags, and hardpoints without tabbing to scoreboard.',
      },
      {
        title: 'Soundless callouts',
        desc: 'Spot flanks early when teammates are not on comms in public servers.',
      },
      {
        title: 'Preset ranges',
        desc: 'Conservative defaults for first launch—tighten ESP distance before ranked-style mixes.',
      },
    ],
  },
  {
    title: 'Spoofers & recovery',
    icon: 'shieldCheck',
    features: [
      {
        title: 'HWID Spoofer',
        desc: 'Rotate hardware IDs between accounts when VAC or server bans block a fresh install.',
      },
      {
        title: 'UGC appeals',
        desc: 'Structured Steam and account recovery flows when holds or bans need documentation.',
      },
      {
        title: 'Cloud DMA path',
        desc: 'Separate checkout for cloud memory layer when you run DMA instead of external only.',
      },
      {
        title: 'Status-first buying',
        desc: 'Check the live banner on buymw4cheats.org before spoofing or relaunching after a patch.',
      },
    ],
  },
  {
    title: 'Quality of life',
    icon: 'navFeatures',
    features: [
      {
        title: 'Cloud configs',
        desc: 'Save public, SND, and private-match presets and sync them through the portal.',
      },
      {
        title: 'Skin Changer preview',
        desc: 'Preview weapon and character cosmetics locally—separate utility checkout.',
      },
      {
        title: 'Loader & portal updates',
        desc: 'Download from the official portal only; builds ship with patch notes in Support.',
      },
      {
        title: 'Alt-tab & session stability',
        desc: 'Options aimed at fewer disconnects when you swap monitors or recover from desync.',
      },
    ],
  },
];