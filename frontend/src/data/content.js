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
  plan: "PLAN YOUR EVENT",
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
    title: "CREATIVE SOLUTIONS",
    tagline: "Ideas engineered to be felt.",
    desc: "Concept development, creative direction, event ideation and experience design. We find the one idea worth building a world around.",
    items: ["Concept Development", "Creative Direction", "Event Ideation", "Experience Design"],
    image: img("photo-1511578314322-379afb476865"),
  },
  {
    num: "02",
    title: "VISUALIZATION & ENGINEERING",
    tagline: "See it before it exists.",
    desc: "Photoreal 3D renders, AutoCAD layouts, stage design, lighting simulation and cinematic walkthroughs — precision before production.",
    items: ["3D Renders", "AutoCAD Layouts", "Stage Design", "Lighting Simulation", "Walkthroughs"],
    image: img("photo-1618005182384-a83a8bd57fbe"),
  },
  {
    num: "03",
    title: "EVENT MANAGEMENT",
    tagline: "Chaos, conducted.",
    desc: "Space planning, production coordination, execution and project management. Every cue, vendor and cable — orchestrated.",
    items: ["Space Planning", "Production Coordination", "Execution", "Project Management"],
    image: img("photo-1540575467063-178a50c2df87"),
  },
  {
    num: "04",
    title: "BRANDING & IDENTITY",
    tagline: "Worlds with a signature.",
    desc: "Brand creation, rebranding, merchandise, brochures, business cards and event collateral that carry the experience beyond the venue.",
    items: ["Brand Creation", "Rebranding", "Merchandise", "Brochures & Collateral"],
    image: img("photo-1561070791-2526d30994b5"),
  },
];

export const PROJECTS = [
  {
    id: "neodome",
    name: "NEODOME",
    type: "Immersive Product Launch",
    year: "2026",
    client: "Helix Motors",
    location: "Dubai, UAE",
    tagline: "A 40-metre dome that turned a car launch into a spaceship landing.",
    image: img("photo-1501281668745-f7f57925c3b4"),
    concept: "Helix wanted a launch that felt like a transmission from the future. We designed NEODOME — a full-wrap projection dome where the audience stood inside the reveal, surrounded by a 270° kinetic light field built around the car's design language.",
    visual: "The entire venue was rendered and light-simulated in 3D months before load-in: every beam angle, every projection pixel, every guest sightline validated before a single truss was flown.",
    execution: "Fourteen build days, 86 moving fixtures, 2.1 tonnes of flown rigging and one flawless show-call. 1,800 guests walked in. Nobody checked their phone for 52 minutes.",
    stats: [["Guests", "1,800"], ["Build Days", "14"], ["Fixtures", "86"]],
    gallery: [
      img("photo-1492684223066-81342ee5ff30"),
      img("photo-1533174072545-7a4b6ad7a6c3"),
      img("photo-1429962714451-bb934ecdc4ec"),
    ],
  },
  {
    id: "velocity",
    name: "VELOCITY SUMMIT",
    type: "Corporate Conference",
    year: "2025",
    client: "Veloce Tech",
    location: "Singapore",
    tagline: "A keynote stage that moved as fast as the ideas on it.",
    image: img("photo-1540575467063-178a50c2df87"),
    concept: "Veloce's annual summit needed to escape the ballroom aesthetic. We wrapped the keynote in a monolithic LED blade and a stage floor of programmable light — a set that reconfigured itself between every session.",
    visual: "Three full stage transformations were pre-visualized as animated walkthroughs, letting the client direct scene changes like a film before approving the engineering.",
    execution: "Zero-delay changeovers across 22 sessions in two days. The stage reconfigured live in under 40 seconds, in front of 3,000 attendees.",
    stats: [["Attendees", "3,000"], ["Sessions", "22"], ["Changeover", "40s"]],
    gallery: [
      img("photo-1516450360452-9312f5e86fc7"),
      img("photo-1470225620780-dba8ba36b745"),
      img("photo-1493225457124-a3eb161ffa5f"),
    ],
  },
  {
    id: "pulse",
    name: "PULSE FESTIVAL",
    type: "Music Festival",
    year: "2025",
    client: "Nova Live",
    location: "Berlin, Germany",
    tagline: "A main stage designed like a machine that breathes.",
    image: img("photo-1470229722913-7c0e2dbbafd3"),
    concept: "PULSE asked for a stage the crowd could feel from 200 metres. We engineered a facade of articulated light ribs that opened, closed and pulsed with the music — architecture as an instrument.",
    visual: "Lighting simulation across three nights of programming: 14 hours of cues rehearsed entirely in pre-viz, synced to artist setlists before arriving on site.",
    execution: "60,000 people across three days. The stage consumed 30% less power than the previous edition while doubling the fixture count. The crowd named it 'The Lung'.",
    stats: [["Attendance", "60K"], ["Artists", "34"], ["Rig Weight", "9.4T"]],
    gallery: [
      img("photo-1492684223066-81342ee5ff30"),
      img("photo-1514525253161-7a46d19cd819"),
      img("photo-1533174072545-7a4b6ad7a6c3"),
    ],
  },
  {
    id: "aurora",
    name: "AURORA PAVILION",
    type: "Experiential Installation",
    year: "2026",
    client: "Prism X",
    location: "London, UK",
    tagline: "A walkthrough storm of light you could hold in your hands.",
    image: img("photo-1550684376-efcbd6e3f031"),
    concept: "For Prism X we built a pavilion of suspended light — 12,000 addressable points hanging in a volume of haze, reacting to the movement of every visitor walking through it.",
    visual: "Particle simulations and volumetric renders defined the density, height and behaviour of the field before fabrication, calibrated against real visitor-flow models.",
    execution: "Six-week run, fully sold out. Average dwell time: 34 minutes. The installation generated more organic social posts than the brand's previous three campaigns combined.",
    stats: [["Light Points", "12K"], ["Dwell Time", "34m"], ["Run", "6 wks"]],
    gallery: [
      img("photo-1516450360452-9312f5e86fc7"),
      img("photo-1429962714451-bb934ecdc4ec"),
      img("photo-1493225457124-a3eb161ffa5f"),
    ],
  },
  {
    id: "onyx",
    name: "ONYX GALA",
    type: "Private Event",
    year: "2024",
    client: "Orbital Group",
    location: "Monaco",
    tagline: "Black-tie, rebuilt as a piece of theatre.",
    image: img("photo-1511578314322-379afb476865"),
    concept: "A gala with no stage and no front row. We dissolved the boundary between performers and guests: dinner service choreographed like a ballet, rooms that transformed between courses.",
    visual: "Every table sightline, reveal moment and lighting state was rendered to the minute — a 3-hour experience storyboarded like a feature film.",
    execution: "400 guests, five room transformations, one unbroken thread of music. The client called it 'the first gala that felt directed, not decorated'.",
    stats: [["Guests", "400"], ["Transformations", "5"], ["Runtime", "3 hrs"]],
    gallery: [
      img("photo-1470225620780-dba8ba36b745"),
      img("photo-1492684223066-81342ee5ff30"),
      img("photo-1514525253161-7a46d19cd819"),
    ],
  },
  {
    id: "sonic",
    name: "SONIC ARENA",
    type: "Concert Production",
    year: "2025",
    client: "Apex Sound",
    location: "Seoul, South Korea",
    tagline: "An arena show engineered to hit like a stadium.",
    image: img("photo-1524368535928-5b5e00ddc76b"),
    concept: "Apex wanted arena intimacy with stadium scale. We designed a 360° stage with a counter-rotating lighting crown — no bad seats, no backs to the show.",
    visual: "Full arena model with per-seat sightline analysis and a complete lighting pre-program rendered against the actual show audio.",
    execution: "18,000 fans a night for five nights. The rotating crown executed 212 automated moves per show without a single missed position.",
    stats: [["Capacity", "18K"], ["Shows", "5"], ["Auto Moves", "212"]],
    gallery: [
      img("photo-1533174072545-7a4b6ad7a6c3"),
      img("photo-1501281668745-f7f57925c3b4"),
      img("photo-1516450360452-9312f5e86fc7"),
    ],
  },
];

export const CASE_STUDIES = PROJECTS.map((p) => ({
  id: p.id,
  name: p.name,
  client: p.client,
  type: p.type,
  year: p.year,
  location: p.location,
  image: p.image,
  tagline: p.tagline,
  challenge:
    "The brief arrived with high stakes and a fixed date: a demanding audience, an ambitious concept and zero room for a second take. Full challenge notes available on request.",
  concept: p.concept,
  approach: p.visual,
  execution: p.execution,
  result:
    "Delivered on schedule and on budget, with the full experience running exactly as pre-visualized. Detailed outcomes and references available on request.",
  stats: p.stats,
  gallery: p.gallery,
}));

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

// Client logos: 10 supplied PNGs (white-on-transparent, used exactly as provided).
export const CLIENTS = [
  { name: "AI Boomi", image: "/clients/ai-boomi.png" },
  { name: "Confluent", image: "/clients/confluent.png" },
  { name: "Goodwin Signs", image: "/clients/goldman.png" },
  { name: "Kissflow", image: "/clients/kissflow.png" },
  { name: "MacAdmins", image: "/clients/macadmins.png" },
  { name: "Mangaldeep", image: "/clients/mangaldeep.png" },
  { name: "o9 Solutions", image: "/clients/o9.png" },
  { name: "Pernod Ricard", image: "/clients/pernod-ricard.png" },
  { name: "The World Bank", image: "/clients/world-bank.png" },
  { name: "Zuari Cement", image: "/clients/zuari.png" },
];

// Founders — supplied portraits.
export const TEAM = [
  {
    key: "founder",
    name: "SWAROOP KRISHNA",
    role: "Founder",
    bio: "Founder of Running Django Events — leading creative direction and experience design from Chennai.",
    image: "/team/swaroop-krishna.webp",
  },
  {
    key: "cofounder",
    name: "KIRAN SARIN",
    role: "Co-Founder",
    bio: "Co-Founder of Running Django Events — driving production, planning and flawless execution.",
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
];

// PLACEHOLDER editorials — replace with published articles when supplied.
export const BLOGS = [
  {
    slug: "directed-not-decorated",
    category: "Experience Design",
    title: "Why Great Events Are Directed, Not Decorated",
    excerpt:
      "Placeholder excerpt — a short editorial summary of the article goes here, replaced when the final piece is published.",
    date: "Jul 2026",
    readTime: "5 min read",
    cover: img("photo-1514525253161-7a46d19cd819"),
  },
  {
    slug: "render-to-rigging",
    category: "Visualization",
    title: "From Render to Rigging: Why 3D Pre-Viz Saves Events",
    excerpt:
      "Placeholder excerpt — a short editorial summary of the article goes here, replaced when the final piece is published.",
    date: "Jun 2026",
    readTime: "7 min read",
    cover: img("photo-1618005182384-a83a8bd57fbe"),
  },
  {
    slug: "forty-second-changeover",
    category: "Production",
    title: "The Anatomy of a 40-Second Stage Changeover",
    excerpt:
      "Placeholder excerpt — a short editorial summary of the article goes here, replaced when the final piece is published.",
    date: "May 2026",
    readTime: "6 min read",
    cover: img("photo-1501281668745-f7f57925c3b4"),
  },
  {
    slug: "brand-worlds",
    category: "Branding",
    title: "Building Brand Worlds People Can Actually Walk Into",
    excerpt:
      "Placeholder excerpt — a short editorial summary of the article goes here, replaced when the final piece is published.",
    date: "Apr 2026",
    readTime: "4 min read",
    cover: img("photo-1561070791-2526d30994b5"),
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
  phone: "+91 9543566777",
  locations: ["Chennai, India", "Bangalore, India", "Goa, India", "Dubai, UAE"],
};

export const COMPANY = {
  legalName: "RUNNING DJANGO EVENTS",
  brandName: "Running Django Events",
  address:
    "ASV Chandilya Towers, Evolve Business Spaces, Nehru Nagar, Chennai, Thoraipakkam, Tamil Nadu 600097",
  email: "info@runningdjango.in",
  phone: "+91 9543566777",
  website: "www.runningdjango.in",
};
