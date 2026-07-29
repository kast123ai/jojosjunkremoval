export const BUSINESS = {
  name: "Jojo's Junk Removal",
  legalTagline: "YOU POINT. WE HAUL. IT'S GONE.",
  phoneDisplay: "416-659-2400",
  phoneE164: "+14166592400",
  phoneHref: "tel:+14166592400",
  smsHref: "sms:+14166592400",
  email: "jojosjunkco@gmail.com",
  emailHref: "mailto:jojosjunkco@gmail.com",
  primaryMarket: "Georgetown & Halton Hills",
  serviceAreaShort: "Serving Halton Region, Brampton & Caledon",
  vehicle: "GMC Savana 2500",
} as const;

export type ServiceRegion = {
  name: string;
  cities: string[];
};

export const SERVICE_REGIONS: ServiceRegion[] = [
  {
    name: "Halton Region",
    cities: ["Georgetown", "Halton Hills", "Milton", "Oakville", "Burlington"],
  },
  {
    name: "Brampton",
    cities: ["Brampton"],
  },
  {
    name: "Caledon",
    cities: ["Caledon"],
  },
];

export const ALL_SERVICE_CITIES = SERVICE_REGIONS.flatMap((r) => r.cities);

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "Everything We Haul", href: "/#everything-we-haul" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Before & After", href: "/#before-after" },
  { label: "About Us", href: "/about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];
