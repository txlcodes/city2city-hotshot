export const site = {
  name: "City 2 City Transport & Hotshot Service",
  shortName: "City 2 City",
  phone: "(505) 907-6610",
  phoneHref: "tel:+15059076610",
  email: "dispatch@city2cityhotshot.com", // placeholder — confirm with client
  address: "Permian Basin, TX & NM", // dispatch-based carrier, no public storefront/address
  mapsHref: "https://maps.google.com/?q=Permian+Basin+TX",
  hours: "24/7 Dispatch — Oilfield, Commercial & Residential Loads",
  tagline: "Oilfield, commercial & residential hotshot hauling — 24/7 across the Permian Basin.",
  serving: "Hotshot transport for the Permian Basin — oilfield, commercial & residential",
  city: "Permian Basin",
  region: "West Texas & Southeast New Mexico",
  license: "USDOT #4229987 · MC 01635813 · TxDMV #0100977O3C", // ⚠️ confirm exact digits with client — read off a photo of the truck decal

  // ── Logo ──────────────────────────────────────────────────────────────
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Transport & Hotshot Service",
  },

  // ── Header blue strip ─────────────────────────────────────────────────
  headerTag: "24/7 Hotshot Dispatch — Oilfield · Commercial · Residential",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Licensed hotshot carrier hauling oilfield equipment, commercial freight, RVs and residential loads on flatbed and gooseneck trailers, 24/7, across the Permian Basin and beyond.",
  footerVisitLine: "Dispatch answers 24/7 — no storefront, we come to the load",
  footerAreaSuffix: "and the surrounding Permian Basin region, TX & NM.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Got a load that can't wait?",
  ctaHeadingAccent: "Call dispatch now.",
  ctaSub:
    "Oilfield equipment, commercial freight, an RV or a house full of furniture — call or text and we'll get a truck moving.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "truck" as "droplets" | "paintroller" | "wrench" | "flame" | "truck",
    greeting: "Hey there! 👋 Welcome to City 2 City Transport & Hotshot Service. What do you need hauled?",
    quick: [
      { key: "oilfield", label: "🛢️ Oilfield equipment" },
      { key: "freight", label: "📦 Commercial freight" },
      { key: "rv", label: "🚐 RV / 5th wheel" },
      { key: "residential", label: "🏠 Residential move" },
      { key: "human", label: "💬 Talk to dispatch" },
    ],
    topicMap: {
      oilfield: "Oilfield equipment hauling",
      freight: "Commercial freight",
      rv: "RV / 5th wheel transport",
      residential: "Residential move",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. What's the load, and where's it picking up / dropping off?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "City 2 City Transport & Hotshot Service | Permian Basin Hotshot Hauling",
      description:
        "City 2 City Transport & Hotshot Service hauls oilfield equipment, commercial freight, RVs and residential loads on flatbed & gooseneck trailers — 24/7 across the Permian Basin. Call (505) 907-6610.",
      keywords: [
        "hotshot trucking Permian Basin",
        "oilfield equipment hauling Texas",
        "hotshot hauling New Mexico",
        "flatbed transport Midland Odessa",
        "RV transport Permian Basin",
        "24/7 hotshot dispatch",
        "commercial freight hotshot carrier",
        "gooseneck trailer hauling",
      ],
    },
    contact: {
      title: "Contact Dispatch | City 2 City Transport & Hotshot Service",
      description:
        "Call or text (505) 907-6610 — City 2 City dispatch answers 24/7 for oilfield, commercial and residential hotshot loads across the Permian Basin.",
    },
    gallery: {
      title: "Gallery | City 2 City Transport & Hotshot Service",
      description:
        "A look at the flatbed and gooseneck loads City 2 City hauls — oilfield equipment, RVs and 5th wheels — across the Permian Basin.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "#", icon: "facebook" }, // placeholder — confirm real page
  { label: "Google", href: "https://maps.google.com/?q=Permian+Basin+TX", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Oilfield Equipment Hauling",
  "Commercial Freight",
  "RV / 5th Wheel Transport",
  "Heavy Equipment Transport",
  "Residential Move",
  "Something Else",
];
export const contactFormButtonLabel = "Get a Hauling Quote";

// Blue icon strip directly under the hero
export const serviceStrip = [
  { label: "Oilfield Hauling", icon: "flame" },
  { label: "Commercial Freight", icon: "boxes" },
  { label: "RV & Trailer Transport", icon: "truck" },
  { label: "Residential Moves", icon: "home" },
];

// "Tired of…" pain points
export const painPoints = [
  "Waiting days for a broker to even find you a truck",
  "A load sitting on the ground instead of moving",
  "Carriers who don't know oilfield sites, gate codes or paperwork",
  "Getting bounced between dispatchers with no straight answer",
  "Premium hotshot rates for a truck that still shows up late",
  "No one picking up the phone after hours or on weekends",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "24/7 Hotshot Dispatch",
    desc: "Day, night, weekend or holiday — call or text and we'll get a truck moving on your load.",
  },
  {
    icon: "flame",
    title: "Oilfield-Ready Crew",
    desc: "Wellhead equipment, valves, pipe and fittings — hauled by a crew that knows Permian Basin sites, gate codes and load-out paperwork.",
  },
  {
    icon: "handshake",
    title: "Licensed & Insured",
    desc: "USDOT and MC authority on file, fully insured hauls — for oilfield operators, businesses and homeowners alike.",
  },
  {
    icon: "warehouse",
    title: "Flatbed & Gooseneck Equipped",
    desc: "The right trailer for the load — from a pallet of valves to a full 5th-wheel RV — hauled secure, on time.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "24/7 dispatch for oilfield, commercial & residential loads",
  "Flatbed and gooseneck trailers matched to the job",
  "Straight answers on price and ETA before you commit",
  "Licensed, insured hauls across the Permian Basin",
  "Same-day and next-day pickup on most loads",
];

// Trust strip
export const trustBadges = [
  "USDOT & MC Licensed",
  "Fully Insured",
  "24/7 Dispatch",
  "Oilfield Experienced",
  "Flatbed & Gooseneck",
  "Permian Basin Based",
];

// What We Do (image cards)
export const services = [
  {
    title: "Oilfield Equipment Hauling",
    desc: "Wellhead equipment, valves, pipe and fittings loaded and secured on flatbed for Permian Basin oilfield sites — done to spec, on schedule.",
    img: "/images/hero-equipment-haul.jpg",
  },
  {
    title: "Hotshot & Time-Critical Freight",
    desc: "A load that can't wait for a standard carrier's schedule — hotshot dispatch gets a truck moving today, not next week.",
    img: "/images/rv-haul.jpg",
  },
  {
    title: "RV & 5th-Wheel Transport",
    desc: "Travel trailers, 5th wheels and toy haulers hauled across the state or across the country, strapped down and driven right.",
    img: "/images/promo-flyer.jpg",
  },
  {
    title: "Heavy Equipment & Machinery",
    desc: "Skid steers, generators, compressors and shop equipment — moved on gooseneck flatbed with the right tie-downs for the load.",
    img: "/images/hero-equipment-haul.jpg",
  },
  {
    title: "Commercial Freight & Delivery",
    desc: "Time-critical commercial loads for businesses across the Permian Basin — booked fast, tracked, and delivered on your timeline.",
    img: "/images/rv-haul.jpg",
  },
  {
    title: "Residential Moves & Hauling",
    desc: "Furniture, appliances and personal loads hauled locally or long-distance — a straightforward quote, no surprises at drop-off.",
    img: "/images/promo-flyer.jpg",
  },
];

export const reasons = [
  {
    title: "Licensed Hotshot Carrier",
    desc: "USDOT and MC authority on file, insured hauls — not a guy with a trailer and no paper trail.",
  },
  {
    title: "Oilfield Site Experience",
    desc: "We know Permian Basin lease roads, gate codes and load-out paperwork — no learning curve on your job.",
  },
  {
    title: "Straight Pricing, No Games",
    desc: "You'll know the price and the ETA before the truck ever leaves the yard.",
  },
  {
    title: "Family-Run, Not a Call Center",
    desc: "Talk to the people actually driving the truck — straight answers, every call.",
  },
];

export const steps = [
  {
    title: "Call or Text Dispatch",
    desc: "Tell us what needs hauled and where — oilfield equipment, freight, an RV or a house full of furniture.",
  },
  {
    title: "We Confirm the Load & Route",
    desc: "We scope the load, match the right trailer, and give you a straight price and pickup window.",
  },
  {
    title: "Loaded & Secured Right",
    desc: "Flatbed or gooseneck, strapped and chained to spec — nothing shifts on the road.",
  },
  {
    title: "Real Updates En Route",
    desc: "Call or text dispatch anytime for a status check — no guessing where your load is.",
  },
  {
    title: "Delivered On Time",
    desc: "On the lease, at the dock, or in your driveway — dropped off right, on schedule.",
  },
];

export const testimonials = [
  {
    name: "J. Ramirez",
    area: "Oilfield Operations, Permian Basin",
    text: "Called at 6 AM needing wellhead equipment moved same day — City 2 City had a truck loaded and rolling before noon. That's the kind of hotshot service we actually need out here.",
  },
  {
    name: "Karen T.",
    area: "Odessa, TX",
    text: "Hauled our 5th wheel across three states without a scratch on it. Communicated the whole way, showed up exactly when they said they would.",
  },
  {
    name: "Mike D.",
    area: "Hobbs, NM",
    text: "Use them for commercial freight whenever a shipment can't wait on a regular carrier. Dispatch always answers, and the price is what they quote — no surprises.",
  },
]; // ⚠️ placeholder testimonials — swap in real client quotes when available

export const areas = [
  "Midland",
  "Odessa",
  "Big Spring",
  "Andrews",
  "Monahans",
  "Pecos",
  "Kermit",
  "Hobbs",
  "Carlsbad",
  "Artesia",
  "Jal",
  "Lovington",
];

export const faqs = [
  {
    q: "What is hotshot trucking?",
    a: "Hotshot trucking is fast, dedicated hauling for loads that need to move now — one truck, one load, no waiting on a full trailer or a set route. We run flatbed and gooseneck rigs built for exactly that.",
  },
  {
    q: "Do you haul oilfield equipment?",
    a: "Yes — wellhead equipment, valves, pipe, fittings and general oilfield freight are a core part of what we haul across the Permian Basin, with a crew that knows lease roads and site paperwork.",
  },
  {
    q: "Can you transport my RV or 5th wheel?",
    a: "Yes. We haul travel trailers, 5th wheels and toy haulers locally or long-distance, loaded and secured on our flatbed equipment.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes — we operate under USDOT and MC authority with insured hauls on every load, oilfield, commercial or residential.",
  },
  {
    q: "How fast can you get a truck out?",
    a: "Dispatch runs 24/7. Most loads get a truck scheduled the same day, and true hotshot needs can often move within hours — call and we'll give you a straight answer.",
  },
  {
    q: "Do you handle commercial freight, or just oilfield loads?",
    a: "Both. We haul commercial freight and time-critical shipments for businesses across the Permian Basin in addition to oilfield equipment.",
  },
  {
    q: "What area do you cover?",
    a: "We're based in the Permian Basin and run loads across West Texas and Southeast New Mexico — including Midland, Odessa, Hobbs, Carlsbad and the surrounding region — plus long-haul runs beyond it.",
  },
  {
    q: "Do you do residential moves?",
    a: "Yes — furniture, appliances and personal loads, hauled locally or across the country, quoted straight with no surprise fees at drop-off.",
  },
];

export const gallery = [
  { img: "/images/hero-equipment-haul.jpg", title: "Oilfield valves & equipment, flatbed hauled" },
  { img: "/images/rv-haul.jpg", title: "5th-wheel & RV transport" },
  { img: "/images/promo-flyer.jpg", title: "City 2 City — flatbed & gooseneck ready" },
];
