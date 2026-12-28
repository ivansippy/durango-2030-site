// Single source of truth for site-wide values.
// The live site is served on www (the apex redirects there), so every
// canonical URL, sitemap entry and structured-data URL uses www.
export const SITE_URL = "https://www.durangoworlds.com";

export const DONATE_URL =
  "https://cfssc.fcsuite.com/erp/donate/create/fund?funit_id=3442";

export const INSTAGRAM_URL = "https://www.instagram.com/durangoworlds/";

export const PRESS_RELEASE_URL =
  "/assets/Press Release Durango Worlds 2030_vFNL.pdf";

// Accessibility help line (shown on /accessibility).
export const ACCESSIBILITY_PHONE = { display: "(970) 799-2423", href: "tel:+19707992423" };
export const ACCESSIBILITY_EMAIL = "manager@durangocyclingchampionship.com";

export const PRESS_RELEASE_PATH = "/updates/durango-to-host-2030-worlds";

export const CONTACTS = [
  { label: "General manager", email: "manager@durangocyclingchampionship.com" },
  { label: "Event coordinator", email: "coordinator@durangocyclingchampionship.com" },
  { label: "Ryan", email: "ryan@durangocyclingchampionship.com" },
];

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/partners", label: "Partners" },
  { href: "/updates", label: "News" },
];

/** Share image for pages that set their own openGraph block (which replaces the layout's). */
export const OG_IMAGES = [
  {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "Durango 2030, UCI Mountain Bike World Championships at Purgatory Resort, Colorado",
  },
];
