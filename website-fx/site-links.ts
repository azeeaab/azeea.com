export const GENIE_URL = "https://azeeagenie.com";
export const INVESTORS_PATH = "/investors";
export const CONTACT_PATH = "/contact";
export const CONTACT_EMAIL = "edward.azaria@azeea.com";

export const mainLinks = [
  { label: "Genie", to: "/genie" },
  { label: "Discovery", to: "/discovery" },
  { label: "ĀTTĀ", to: "/atta" },
  { label: "For Places", to: "/for-places" },
  { label: "Company", to: "/about" },
  { label: "Contact", to: CONTACT_PATH },
];

/** Where Genie computes the site's magic field (sparkles, bursts, swirls). */
export const GENIE_FX_URL: string = import.meta.env.VITE_GENIE_FX_URL || "https://genie.azeea.com";
