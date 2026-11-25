const img = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMAGES = {
  hero: img("photo-1514525253161-7a46d19cd819", 2200),
  world: img("photo-1492684223066-81342ee5ff30", 2200),
  visual: img("photo-1618005182384-a83a8bd57fbe"),
  reality: img("photo-1501281668745-f7f57925c3b4"),
};

export const CTA = {
  primary: "LET'S CREATE A NEW EVENT",
  explore: "EXPLORE OUR WORK",
  consult: "GET A FREE CONSULTATION",
  plan: "START A CONVERSATION",
};

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Services", section: "capabilities" },
  { label: "Contact", section: "contact" },
];

export const MARQUEE_ITEMS = [
  "WE CREATE EXPERIENCES THAT MOVE",
  "EVENT DESIGN",
  "3D VISUALIZATION",
  "STAGE ENGINEERING",
  "BRAND WORLDS",
];

export const CAPABILITIES = [
  {
    num: "01",
    title: "EVENT MANAGEMENT",
    tagline: "Chaos, conducted.",
    desc: "Space planning, production coordination, execution and project management. Every cue, vendor and cable — orchestrated.",
    items: ["Production", "Logistics", "Curation", "Coordination", "Staging"],
    image: img("photo-1540575467063-178a50c2df87"),
  },
  {
    num: "02",
    title: "CREATIVE SOLUTIONS",
    tagline: "Ideas engineered to be felt.",
    desc: "Concept development, creative direction, event ideation and experience design. We find the one idea worth building a world around.",
    items: ["Ideation", "Strategy", "Storytelling", "Innovation", "Execution"],
    image: img("photo-1511578314322-379afb476865"),
  },
  {
    num: "03",
    title: "TEAM BUILDING & OFFSITES",
    tagline: "Teams, brought to life.",
    desc: "Corporate offsites, team-building experiences, leadership retreats and destination planning — designed to bond, recharge and inspire.",
    items: ["Retreats", "Workshops", "Engagement", "Alignment", "Facilitation"],
    image: "/capabilities/team-building.jpg",
  },
  {
    num: "04",
    title: "BRANDING & IDENTITY",
    tagline: "Worlds with a signature.",
    desc: "Brand creation, rebranding, merchandise, brochures, business cards and event collateral that carry the experience beyond the venue.",
    items: ["Positioning", "Visuals", "Messaging", "Guidelines", "Architecture"],
    image: img("photo-1561070791-2526d30994b5"),
  },
];

export const PROJECTS = [
  {
    id: "altius",
    name: "ALTIUS AWARDS",
    type: "Annual Awards Night",
    client: "Kissflow",
    tagline: "An awards night staged like a headline act — crystal, chrome and a full live band.",
    image: "/projects/altius-kissflow.jpg",
  },
  {
    id: "mangaldeep",
    name: "ITC MANGALDEEP SIGMA AWARDS",
    type: "Brand Experience",
    client: "ITC Mangaldeep",
    tagline: "A stage grown from green — gold light, deep foliage and the glow of a diya.",
    image: "/projects/mangaldeep-itc.jpg",
  },
  {
    id: "10k-women",
    name: "10000 WOMEN",
    type: "Leadership Summit",
    client: "IIMB — NSR CEL",
    tagline: "A warm wood-and-gold stage built for ten thousand ambitions.",
    image: "/projects/10k-women-iimb.jpg",
  },
  {
    id: "aiboomi",
    name: "AIBOOMI ANNUAL",
    type: "Community Summit",
    client: "AIBoomi",
    tagline: "BUILD WHAT'S NEXT — a curved LED horizon in electric blue.",
    image: "/projects/aiboomi-annual.jpg",
  },
  {
    id: "confluent-offsite",
    name: "APAC R&D OFFSITE",
    type: "Corporate Offsite",
    client: "Confluent",
    tagline: "Namaskara, Bengaluru — an offsite dressed in the colours of India.",
    image: "/projects/confluent-apac-offsite.jpg",
  },
  {
    id: "splash-of-colors",
    name: "SPLASH OF COLORS",
    type: "Family Day Celebration",
    client: "L&T IDPL",
    tagline: "A sunset lawn draped in red and gold — a family day by the sea.",
    image: "/projects/splash-of-colors-lt.jpg",
  },
];

// International showcase — real delivered events.
export const INTERNATIONAL_PROJECTS = [
  {
    id: "orange-srilanka",
    name: "ORANGE RETAIL CORPORATE OFFSITE",
    type: "Annual Meet",
    client: "Weligama, Sri Lanka",
    tagline: "A beach-themed annual meet under a canopy of crystal light and island colour.",
    image: "/projects/int-orange-srilanka.jpg",
  },
  {
    id: "zuari-bangkok",
    name: "HEIDELBERG LEADERSHIP OFFSITE",
    type: "Corporate Offsite",
    client: "Bangkok, Thailand",
    tagline: "A grand ballroom summit in deep green — Heidelberg Cement's leadership offsite.",
    image: "/projects/int-zuari-bangkok.jpg",
  },
  {
    id: "imocha-dubai",
    name: "IMOCHA GCC CUSTOMER MEET",
    type: "Corporate Conference",
    client: "Dubai, UAE",
    tagline: "A violet-lit conference stage built to launch a smarter, sharper future.",
    image: "/projects/int-imocha-dubai.jpg",
  },
];

export const STAGES = [
  {
    key: "idea",
    num: "01",
    label: "IDEA",
    caption: "Every world starts as a sketch — sightlines, structure and intent drawn before anything is built.",
  },
  {
    key: "visual",
    num: "02",
    label: "VISUAL",
    caption: "The idea becomes photoreal — 3D renders and light simulations that let you walk the event before it exists.",
  },
  {
    key: "reality",
    num: "03",
    label: "REALITY",
    caption: "Then we build it. Pixel for pixel, beam for beam — the render made physical.",
  },
];

export const WORLD_OBJECTS = [
  { label: "Stage", depth: 60, x: 12, y: 22, delay: 0 },
  { label: "Lighting", depth: 90, x: 78, y: 18, delay: 1.2 },
  { label: "Branding", depth: 45, x: 68, y: 68, delay: 0.6 },
  { label: "Architecture", depth: 75, x: 20, y: 72, delay: 1.8 },
  { label: "Audience", depth: 55, x: 45, y: 15, delay: 0.9 },
  { label: "Technology", depth: 85, x: 84, y: 45, delay: 1.5 },
];

export const WHY = [
  { num: "01", pre: "IDEAS THAT HAVE A", hi: "PURPOSE.", note: "Every concept earns its place — nothing decorative, everything deliberate." },
  { num: "02", pre: "DESIGN THAT HAS A", hi: "FUNCTION.", note: "Beauty that also solves flow, sightlines, rigging and budget." },
  { num: "03", pre: "EXPERIENCES THAT HAVE AN", hi: "IMPACT.", note: "Measured in dwell time, goosebumps and what people say on the way home." },
];

export const PROCESS = [
  { num: "01", title: "DISCOVER", desc: "We interrogate the brief until it confesses — goals, audience, site, constraints and the feeling you're actually buying.", tags: ["Briefing", "Site Study", "Audience Map"] },
  { num: "02", title: "CONCEPT", desc: "The creative territory. One big idea, pressure-tested against physics, budget and the story your brand needs to tell.", tags: ["Moodboards", "Narrative", "Theme"] },
  { num: "03", title: "DESIGN", desc: "Stage, space, light and identity drawn as one system. Every sightline and surface designed to carry the concept.", tags: ["Stage Design", "Spatial Planning", "Identity"] },
  { num: "04", title: "VISUALIZE", desc: "Photoreal renders, lighting simulations and walkthroughs. You approve the event after you've already attended it.", tags: ["3D Renders", "Light Sim", "Walkthrough"] },
  { num: "05", title: "PLAN", desc: "Budgets locked, vendors briefed, production scheduled to the minute. The unglamorous work that makes magic reliable.", tags: ["Budget", "Vendors", "Run of Show"] },
  { num: "06", title: "EXECUTE", desc: "Build, rehearse, show-call, strike. A crew that treats opening night like a launch sequence — because it is one.", tags: ["Build", "Show-Call", "Strike"] },
];

// Client logos: bright white silhouettes, area-normalized, alphabetical order (h = display px).
export const CLIENTS = [
  { id: "ai-boomi", name: "Ai Boomi", image: "/clients/slider/ai-boomi.png", h: 36 },
  { id: "airwallex", name: "Airwallex", image: "/clients/slider/airwallex.png", h: 24 },
  { id: "anicut-capital", name: "Anicut Capital", image: "/clients/slider/anicut-capital.png", h: 60 },
  { id: "apollo-hospitals", name: "Apollo Hospitals", image: "/clients/slider/apollo-hospitals.png", h: 82 },
  { id: "aspire-systems", name: "Aspire Systems", image: "/clients/slider/aspire-systems.png", h: 53 },
  { id: "audi", name: "Audi", image: "/clients/slider/audi.png", h: 62 },
  { id: "bajaj-allianz", name: "Bajaj Allianz", image: "/clients/slider/bajaj-allianz.png", h: 31 },
  { id: "bankbazaar-com", name: "Bankbazaar.com", image: "/clients/slider/bankbazaar-com.png", h: 48 },
  { id: "best-seller", name: "Best Seller", image: "/clients/slider/best-seller.png", h: 26 },
  { id: "birla-shakti-cements", name: "Birla Shakti Cements", image: "/clients/slider/birla-shakti-cements.png", h: 52 },
  { id: "bitrix24-india", name: "Bitrix24 India", image: "/clients/slider/bitrix24-india.png", h: 34 },
  { id: "bny-mellon", name: "BNY Mellon", image: "/clients/slider/bny-mellon.png", h: 48 },
  { id: "bunge", name: "Bunge", image: "/clients/slider/bunge.png", h: 48 },
  { id: "cii", name: "CII", image: "/clients/slider/cii.png", h: 48 },
  { id: "confluent", name: "Confluent", image: "/clients/slider/confluent.png", h: 48 },
  { id: "cpaai", name: "CPAAI", image: "/clients/slider/cpaai.png", h: 45 },
  { id: "cto-talk", name: "CTO Talk", image: "/clients/slider/cto-talk.png", h: 34 },
  { id: "darwinbox", name: "DarwinBox", image: "/clients/slider/darwinbox.png", h: 48 },
  { id: "deugro", name: "Deugro", image: "/clients/slider/deugro.png", h: 48 },
  { id: "entreprenuer-organization", name: "Entreprenuer Organization", image: "/clients/slider/entreprenuer-organization.png", h: 52 },
  { id: "eox", name: "EOX", image: "/clients/slider/eox.png", h: 62 },
  { id: "firstcry-com", name: "Firstcry.com", image: "/clients/slider/firstcry-com.png", h: 48 },
  { id: "genesys", name: "Genesys", image: "/clients/slider/genesys.png", h: 36 },
  { id: "gitlab", name: "GitLab", image: "/clients/slider/gitlab.png", h: 30 },
  { id: "goldman-sachs", name: "Goldman Sachs", image: "/clients/slider/goldman-sachs.png", h: 49 },
  { id: "google", name: "Google", image: "/clients/slider/google.png", h: 48 },
  { id: "greaves-cotton", name: "Greaves Cotton", image: "/clients/slider/greaves-cotton.png", h: 74 },
  { id: "hero", name: "Hero", image: "/clients/slider/hero.png", h: 48 },
  { id: "hexaware-technologies", name: "Hexaware Technologies", image: "/clients/slider/hexaware-technologies.png", h: 59 },
  { id: "hotelogix", name: "Hotelogix", image: "/clients/slider/hotelogix.png", h: 73 },
  { id: "ifc", name: "IFC", image: "/clients/slider/ifc.png", h: 42 },
  { id: "iimb-nsr-cel", name: "IIMB - NSR CEL", image: "/clients/slider/iimb-nsr-cel.png", h: 48 },
  { id: "imc", name: "IMC", image: "/clients/slider/imc.png", h: 48 },
  { id: "imocha", name: "iMocha", image: "/clients/slider/imocha.png", h: 48 },
  { id: "inflexor", name: "Inflexor", image: "/clients/slider/inflexor.png", h: 48 },
  { id: "itc-limited", name: "ITC Limited", image: "/clients/slider/itc-limited.png", h: 80 },
  { id: "itc-mangaldeep", name: "ITC Mangaldeep", image: "/clients/slider/itc-mangaldeep.png", h: 20 },
  { id: "jsl-jindal-stainless", name: "JSL Jindal Stainless", image: "/clients/slider/jsl-jindal-stainless.png", h: 36 },
  { id: "keune", name: "Keune", image: "/clients/slider/keune.png", h: 55 },
  { id: "kissflow", name: "Kissflow", image: "/clients/slider/kissflow.png", h: 34 },
  { id: "l-t", name: "L&T", image: "/clients/slider/l-t.png", h: 79 },
  { id: "lohiya-group", name: "Lohiya Group", image: "/clients/slider/lohiya-group.png", h: 50 },
  { id: "m2p", name: "M2P", image: "/clients/slider/m2p.png", h: 79 },
  { id: "mac-admins-india", name: "Mac Admins India", image: "/clients/slider/mac-admins-india.png", h: 62 },
  { id: "mahindra", name: "Mahindra", image: "/clients/slider/mahindra.png", h: 48 },
  { id: "mela-ventures", name: "Mela Ventures", image: "/clients/slider/mela-ventures.png", h: 54 },
  { id: "mercedes-benz", name: "Mercedes Benz", image: "/clients/slider/mercedes-benz.png", h: 48 },
  { id: "motherhood", name: "Motherhood", image: "/clients/slider/motherhood.png", h: 48 },
  { id: "mudhal-vc", name: "Mudhal VC", image: "/clients/slider/mudhal-vc.png", h: 34 },
  { id: "neeyamo", name: "Neeyamo", image: "/clients/slider/neeyamo.png", h: 48 },
  { id: "o9-solutions", name: "o9 Solutions", image: "/clients/slider/o9-solutions.png", h: 52 },
  { id: "orange-retail-finances", name: "Orange Retail Finances", image: "/clients/slider/orange-retail-finances.png", h: 48 },
  { id: "oren-hydrocarbons", name: "Oren Hydrocarbons", image: "/clients/slider/oren-hydrocarbons.png", h: 82 },
  { id: "pernod-ricard-india", name: "Pernod Ricard India", image: "/clients/slider/pernod-ricard-india.png", h: 49 },
  { id: "powerhouse-ventures", name: "PowerHouse Ventures", image: "/clients/slider/powerhouse-ventures.png", h: 62 },
  { id: "relaince", name: "Relaince", image: "/clients/slider/relaince.png", h: 66 },
  { id: "saas-insider", name: "Saas Insider", image: "/clients/slider/saas-insider.png", h: 48 },
  { id: "samsung", name: "Samsung", image: "/clients/slider/samsung.png", h: 48 },
  { id: "scaler", name: "Scaler", image: "/clients/slider/scaler.png", h: 36 },
  { id: "scapia", name: "Scapia", image: "/clients/slider/scapia.png", h: 48 },
  { id: "schwing-stetter", name: "Schwing Stetter", image: "/clients/slider/schwing-stetter.png", h: 48 },
  { id: "singlestore", name: "SingleStore", image: "/clients/slider/singlestore.png", h: 48 },
  { id: "speciale-invest", name: "Speciale Invest", image: "/clients/slider/speciale-invest.png", h: 70 },
  { id: "standard-chartered", name: "Standard Chartered", image: "/clients/slider/standard-chartered.png", h: 56 },
  { id: "ted-x", name: "Ted X", image: "/clients/slider/ted-x.png", h: 48 },
  { id: "trident-growth-partners", name: "Trident Growth Partners", image: "/clients/slider/trident-growth-partners.png", h: 50 },
  { id: "vkc-pride", name: "VKC Pride", image: "/clients/slider/vkc-pride.png", h: 55 },
  { id: "whatfix", name: "Whatfix", image: "/clients/slider/whatfix.png", h: 48 },
  { id: "world-bank", name: "World Bank", image: "/clients/slider/world-bank.png", h: 56 },
  { id: "ypo", name: "YPO", image: "/clients/slider/ypo.png", h: 49 },
  { id: "zuari-cements", name: "Zuari Cements", image: "/clients/slider/zuari-cements.png", h: 46 },
  { id: "zuci-systems", name: "Zuci Systems", image: "/clients/slider/zuci-systems.png", h: 50 },
];

// Founders — supplied portraits.
export const TEAM = [
  {
    key: "founder",
    name: "SWAROOP KRISHNA",
    role: "Founder",
    bio: "Driving end-to-end production, strategic planning, and flawless execution — turning ambitious concepts into seamless, unforgettable live experiences.",
    image: "/team/swaroop-krishna.webp",
  },
  {
    key: "cofounder",
    name: "KIRAN SARIN",
    role: "Co-Founder",
    bio: "Leading creative direction, spatial experience, and client partnerships — translating bold client visions into immersive worlds that leave a lasting mark.",
    image: "/team/kiran-sarin.webp",
  },
];

// Client testimonials with supplied logos.
export const TESTIMONIALS = [
  {
    logo: "/clients/confluent.png",
    quote:
      "Working with Running Django makes every offsite feel effortless. We truly couldn't ask for a better partner to keep things running so smoothly.",
    name: "POOJA",
    designation: "",
    company: "Confluent",
  },
  {
    logo: "/clients/mudhal-vc.png",
    quote:
      "Whenever we're planning an event—personal or professional—Swarup and Kiran are our absolute go-to team. They handle every single detail with incredible efficiency.",
    name: "ARAVIND",
    designation: "",
    company: "Mudhal VC",
  },
  {
    logo: "/clients/speciale-invest.png",
    quote:
      "Running Django has been our trusted event partner from day one, and honestly, we've never looked back.",
    name: "VISHESH",
    designation: "Partner",
    company: "Speciale Invest",
  },
  {
    logo: "/clients/slider/genesys.png",
    quote:
      "It was a great experience. Seamless execution of the event by your team in spite of so many last minute adjustments.",
    name: "MS. SUBHASHINI V G",
    designation: "",
    company: "Genesys",
  },
  {
    logo: "/clients/slider/l-t.png",
    quote:
      "We at L&T IDPL had a great experience associating ourselves with Running Django for our Family Day 2019. A completely professional team with excellent staff. The high points of our association are excellent creativity, utmost cooperation with the client and on-time delivery.",
    name: "SURESH KUMAR",
    designation: "",
    company: "L&T IDPL",
  },
  {
    logo: "/clients/slider/world-bank.png",
    quote:
      "When it comes to event management, Running Django Events stands out as the perfect partner. My experience with them has been truly extraordinary.",
    name: "MR. UMANANDA MUKHERJEE",
    designation: "",
    company: "The World Bank",
  },
];

// Social profiles — only platforms with a valid URL are rendered.
export const SOCIALS = [
  { name: "Instagram", url: "https://www.instagram.com/runningdjangoevents" },
  { name: "LinkedIn", url: "https://in.linkedin.com/company/running-django-events" },
  { name: "YouTube", url: "https://youtube.com/@runningdjango5645" },
  { name: "Facebook", url: "https://www.facebook.com/runningdjango" },
];

export const EVENT_TYPES = [
  "Corporate Event",
  "Product Launch",
  "Concert / Festival",
  "Brand Experience",
  "Exhibition / Installation",
  "Private Event",
  "Something Else Entirely",
];

export const CONTACT = {
  email: "contact@runningdjango.in",
  phone: "+91 98842 02700",
  locations: [
    { name: "Chennai, India", url: "https://maps.app.goo.gl/XNEcPzVXgdUg1MGEA" },
    { name: "Bangalore, India", url: "https://share.google/29G6hTKgJ5hbHiPCg" },
    { name: "Dubai, UAE", url: "https://www.google.com/search?q=masdar+city+free+zone" },
  ],
};

export const COMPANY = {
  legalName: "RUNNING DJANGO EVENTS",
  brandName: "Running Django Events",
  address:
    "ASV Chandilya Towers, Evolve Business Spaces, Nehru Nagar, Chennai, Thoraipakkam, Tamil Nadu 600097",
  email: "info@runningdjango.in",
  phone: "+91 98842 02700",
  website: "www.runningdjango.in",
};
