# RUNNING DJANGO EVENTS — PRD

## Original Problem Statement
Premium, highly interactive cinematic single-page website for event design & experience company "Running Django Events" (tagline: "WE CREATE EXPERIENCES THAT MOVE."). Dark identity (ash black, deep charcoal, white, cinematic red accent), massive grotesk typography, 10 sections: cinematic hero, brand statement, capabilities cards, selected work + case studies, idea→visual→reality slider, immersive world section, why statements, process timeline, client wall, contact form, footer. Premium motion: smooth scrolling, parallax, magnetic buttons, custom cursor, grain, loader. Fully responsive with fullscreen mobile menu.

## Architecture
- Frontend: React 19 + Tailwind + framer-motion 11 + lenis (smooth scroll). Single-page, section components in `/app/frontend/src/components/`, content data in `/app/frontend/src/data/content.js`.
- Backend: FastAPI `/api/enquiries` (POST create, GET list) → MongoDB `enquiries` collection.
- Fonts: Clash Display (fontshare), Plus Jakarta Sans + JetBrains Mono (Google).
- Imagery: curated Unsplash stock (concert/stage/lighting), IDEA stage rendered as custom SVG blueprint.

## User Personas
- Marketing/brand leads scouting an event design studio (want proof of craft + fast contact).
- Event producers evaluating visualization/engineering capability.
- Talent/creative partners browsing portfolio.

## Implemented (2026-09-09)
- Loader with brand reveal + progress; lenis momentum scroll; custom red cursor; grain overlay.
- Hero: masked line-by-line headline reveal, mouse parallax layers, red glow orbs, magnetic CTAs, scroll indicator.
- Dual-direction editorial marquee; scroll-parallax brand statement.
- Capabilities: 4 hover-expanding cards (flex-grow) with red accent line, sliding content; vertical on mobile.
- Selected Work: editorial bento grid, per-card red "VIEW" cursor follower, fullscreen case study modal (hero, meta, stats, concept/visualization/execution chapters, gallery, CTA), ESC to close.
- Idea → Visual → Reality: draggable scrub slider + stage buttons, custom SVG blueprint stage.
- Immersive World: cursor-reactive floating glass chips (Stage/Lighting/Branding/Architecture/Audience/Technology).
- Why: 3 masked statement reveals. Process: 6-step timeline, scroll-highlighted active step in red + animated progress line.
- Client wall (monochrome → glow hover), dramatic contact section with working form (saves to DB + sonner toast), footer with giant outline wordmark.
- Verified: POST/GET /api/enquiries (curl), case study modal open/close, stages slider, contact submit e2e with toast, mobile menu + mobile layout.

## Backlog / Next
- P1: Admin view for enquiries (or email notification via Resend).
- P1: Real client logos + real project imagery.
- P2: Dedicated case-study routes (shareable URLs), blog/journal section.
- P2: WebGL hero upgrade (shader fog / 3D truss), page transition system if multi-page.
- P2: i18n, analytics events, OG share images.

## Update v2 (2026-09-15)
- New supplied RD monogram logo (/public/logo.png) live in header, mobile menu, loader, footer.
- CTA system: JOIN THE EXPERIENCE (primary red) in hero + navbar; GET A FREE CONSULTATION on contact form; PLAN YOUR EVENT on case-study/about CTAs. "START A PROJECT" removed.
- Contact form: phone now "Phone Number *", required, custom inline validation messages (empty + invalid format).
- Multi-page architecture (react-router + page transitions): /, /about, /projects, /projects/:id, /case-studies, /case-studies/:id, /blogs, /blogs/:slug, /privacy-policy, /terms-and-conditions.
- Homepage work cards now navigate to dedicated project detail pages (modal removed).
- New home sections: TRUSTED BY infinite logo slider (pause on hover, reusable ClientLogo), WHAT OUR CLIENTS SAY testimonials, AWARDS & RECOGNITION, INSIGHTS & STORIES (2 blogs + 2 case studies + view-all links), THE PEOPLE BEHIND THE EXPERIENCE team preview.
- Footer rebuilt: logo, Navigate/Legal/Contact columns, social icon row, giant wordmark, "© 2026 Running Django Events. All Rights Reserved."
- Social icons: Instagram / LinkedIn / X (inline SVGs; lucide dropped brand icons). URLs are empty placeholders in content.js SOCIALS — render "#" until real profile URLs supplied.
- PLACEHOLDER content marked in data: team names/portraits, testimonials, awards, blog articles, social URLs, legal copy.
- Fixed: nested whileInView clip-path reveal flakiness (now useInView-driven).

## Update v3 (2026-09-18)
- Clientele slider now uses 5 supplied client PNG logos (AI Boomi, Confluent, Goodwin Signs, Kissflow, MacAdmins — white-on-transparent, cardless, pause-on-hover) + 5 editable placeholder slots (clients 06-10; drop PNGs into /public/clients/ and set `image` in content.js).
- Testimonials cards have a client-logo slot per card (TESTIMONIALS[].logo in content.js); quotes/names remain marked placeholders.
- Socials: Instagram/LinkedIn/YouTube with real URLs; Facebook entry exists but hidden until URL pasted (content.js SOCIALS); X removed; Behance fully absent.
- Awards & Recognition section completely removed from homepage.
- Hero/header overlap fixed: hero section now min-h-[100svh] with header-height spacer; verified desktop + mobile.
- Contact info updated everywhere (contact section, footer, mobile menu, legal pages): +91 9543566777, info@runningdjango.in, Chennai.
- Privacy Policy: full company-specific 12-section policy with ASV Chandilya Towers address block. Terms & Conditions: full 14-section terms with contact block.
- Pending user ask from earlier (paused): Resend email integration for enquiry notifications.

## Update v4 (2026-09-18)
- All 10 client logos live in the TRUSTED BY slider: AI Boomi, Confluent, Goodwin Signs, Kissflow, MacAdmins, Mangaldeep, o9 Solutions, Pernod Ricard, The World Bank, Zuari Cement (files in /public/clients/).
- Resend (Emergent-managed) email alerts enabled: every enquiry POST /api/enquiries now sends a branded notification to OWNER_EMAIL (info@runningdjango.in) with full enquiry details; reply-to set to info@runningdjango.in. Enquiry still saves to MongoDB even if email fails. Verified end-to-end with a live test send (202 Accepted, email id returned).

## Update v5 (2026-10-15)
- Real founder portraits live: Swaroop Krishna (Founder) and Kiran Sarin (Co-Founder) in the homepage team section and /about Leadership (files in /public/team/); placeholder notes removed.

## Update v6 (2026-10-21)
- Facebook icon live (https://www.facebook.com/runningdjango) in footer + contact social rows.
- Enquiry notifications now go to contact@runningdjango.in (OWNER_EMAIL); secrets stay server-side only.
- Project Brief form: phone field fully removed; project description now optional; form submits with just name/email/event type (verified).
- Branch locations everywhere: Chennai, Bangalore, Goa (India) + Dubai, UAE — contact section grid, footer list, mobile menu.
- Blogs & Case Studies removed from top nav; now in footer's legal/secondary column. Pages/routes untouched.
- Primary CTA everywhere: "LET'S CREATE A NEW EVENT" (hero + navbar), style unchanged.
- Clientele slider moved to sit immediately below WHAT WE BUILD (order verified: capabilities → clientele → work).
- Responsive re-checked: no horizontal overflow, mobile hero/menu/slider/footer all clean.

## Update v7 (2026-10-26)
- New "OUR GLOBAL FOOTPRINT" section immediately after hero: real d3-geo Natural Earth world map (topojson bundled at /public/data/world-countries.json, Antarctica filtered), 22 city pins at verified lat/lng from single source src/data/geo.js, collision-relaxed overlapping pins, hover tooltips, pulsing country rings + country chip row, floating glass panel with eased count-up (e.g. 28+ UAE), country fill highlight, subduing of other markers, Esc/outside-click close, keyboard focusable pins/chips, sr-only summary, reduced-motion support. Countries: US 12+, Mexico 1+, Italy 2+, Croatia 1+, UAE 28+, Sri Lanka 16+, Thailand 20+, Vietnam 2+, Singapore 2+, Australia 1+.
- Data ambiguity flagged: "Qatar City" supplied under UAE is placed at its true coordinates (Doha, Qatar 25.2854, 51.5310) while remaining in the UAE group per the spreadsheet.
- Singapore has no polygon in 110m topojson, so its country-fill highlight doesn't apply (pin works).

## Update v8 (2026-10-26)
- Global map: country anchor markers are now red circles with white pin glyphs (pulse retained); each event country is filled with its own muted accent color (US blue, Mexico amber, Italy green, Croatia violet, UAE brand red, Sri Lanka teal, Thailand pink, Vietnam yellow, Singapore cyan, Australia coral) with matching colored borders, chip dots, tooltip labels and panel accents; selecting a country deepens its fill.

## Update v9 (2026-10-26)
- Real testimonials live: Pooja (Confluent), Aravind (Mudhal VC), Vishesh — Partner (Speciale Invest) with supplied logos (Mudhal VC + Speciale Invest added to /public/clients/). Section is now a slow infinite horizontal loop (48s) with pause-on-hover, hover lift + red accent line, edge fades, reduced-motion static fallback.

## Update v10 (2026-11-02)
- Global Footprint: India added (lime #A8E063, anchor Bombay/Mumbai + Chennai + Goa, 1000+ events with same count-up/panel/pin interactions). Totals line now 1085+ across 11 countries.
- Homepage reordered: Hero → Marquee → World (event-experience loop) → Statement → What We Build + Clientele → Global Footprint → Work → Process → Testimonials → Team → Contact.
- Removed: Why Running Django section, Idea→Visual→Reality section, Insights & Stories (homepage section, /blogs + /case-studies routes, footer links, data exports); pages/components deleted; no leftover references.
- Footer: giant outline wordmark removed, padding tightened.
- Navbar: RD logo + "Running Django Events" wordmark text (display font, red Django).

## Update v11 (2026-11-03)
- Clientele slider rebuilt from the supplied client spreadsheet: 63 real client logos (62 embedded + Zuari from earlier upload), each normalized to an equal-size white silhouette (240x88 transparent canvas) in /public/clients/slider/. Slower, smoother 120s loop with GPU-friendly transform. 5 clients had no logo in the sheet (YPO, Mahindra, Schwing Stetter, VKC Pride, Whatfix) — not shown until logos are supplied. Slider names now match the spreadsheet (e.g. Goldman Sachs corrected from the earlier mislabel).

## Update v12 (2026-11-03)
- Slider now 68 logos at equal display height (h-14/20, tight-cropped H=96 white silhouettes): added web-sourced YPO (official white PNG), Mahindra (Wikimedia), Schwing Stetter (official SVG rasterized), VKC Pride + Whatfix (official), replaced bad Lohiya Group with the proper lohiyagroup.in logo. EO and other wide wordmarks now render at full height.
- Fixed regression: Australia (Sydney, 1 event) restored on the Global Footprint map — it was accidentally replaced when India was added. Totals: 1085+ events, 11 countries.

## Update v13 (2026-11-03)
- Slider logos rebalanced with area-based normalization (equal visual weight, professional spacing); EO and MacAdmins boosted for readability; Lohiya Group correctly replaced (fixed white-fill badge blob via luminance mask).
- Hero: removed "EST. MMXXIV — Worldwide" side text.
- Contact + footer locations: Chennai pin links to https://maps.app.goo.gl/XNEcPzVXgdUg1MGEA, Bangalore pin to https://share.google/29G6hTKgJ5hbHiPCg (new tab); Goa/Dubai remain plain text.

## Update v14 (2026-11-03)
- All logos full bright white; the 7 dim ones (o9, Confluent, Ai Boomi, Goldman Sachs, ITC Mangaldeep, Pernod Ricard, World Bank) re-traced from the bright original uploads with thickened strokes and larger display heights — fixed a slug mismatch (sheet names "Pernod Ricard India"/"World Bank") that kept dim embedded versions in use.
- Goa branch removed from contact locations (now Chennai + Bangalore with map links, Dubai plain).

## Update v15 (2026-11-06)
- All 68 slider logos brightened to solid white (alpha-amplified silhouettes), alphabetical order, per-logo display heights; EO replaced with official white logo from eonetwork.org; Zuari kept from supplied high-quality upload (public sources too low-res / blocked); Mangaldeep sized down; inverted-card logos (Bankbazaar, EOX, M2P, Trident) specially handled so no white boxes.
- Project detail feature removed: home work cards and /projects rows are now presentation-only (hover zoom + title animation kept); /projects/:id route, ProjectDetail page and StudyLayout deleted; old detail URLs fall back to home safely.
- Dubai location pin now links to a clean Google search URL for Masdar City Free Zone (original link's masked segment was just a tracking parameter).

## Test Credentials
- None required (no auth). See /app/memory/test_credentials.md.

## Update v7 (2026-11-06)
- Portfolio replaced with 6 REAL projects from user-supplied images.docx (extracted via unzip of OOXML media):
  1. ALTIUS — Kissflow (Annual Awards Night)
  2. MANGALDEEP — ITC Mangaldeep (Brand Experience)
  3. #10K WOMEN — IIMB NSR CEL (Leadership Summit)
  4. AIBOOMI ANNUAL — AIBoomi (Community Summit)
  5. APAC R&D OFFSITE — Confluent (Corporate Offsite)
  6. SPLASH OF COLORS — L&T IDPL (Family Day Celebration)
- All placeholder projects (NEODOME, VELOCITY, PULSE, AURORA, ONYX, SONIC) removed from PROJECTS in content.js; unused detail fields (year/location/stats/gallery/concept/visual/execution) deleted.
- Photos stored in /app/frontend/public/projects/*.jpg (resized ≤1600w, q82 progressive).
- Year details removed from all UI: Work card top-right and Projects page row now show client (red) instead of year; header label "6 Projects — Designed & Shipped". Note: years visible inside the photos themselves (printed on stage screens) are part of the supplied imagery.
- Projects page bottom-left credit changed to "Designed & Shipped by RDE"; hero desc updated to reflect real photography.
- Verified via screenshots: /projects list + home Work grid render all 6 real photos with names/types/clients.

## Update v8 (2026-11-10)
- Clientele slider adjustments (user-supplied EO + Standard Chartered logos):
  - Scaled DOWN: Bitrix24 (48→34), Best Seller (34→26), Genesys (48→36), ITC Mangaldeep (27→20), JSL Jindal (48→36), Kissflow (47→34), Airwallex (42→32).
  - Scaled UP: Greaves Cotton (58→74).
  - EO (Entreprenuer Organization) logo replaced with user-supplied EO mark → converted to white silhouette (edge_crop=40 to strip card border), h 52.
  - Mac Admins removed (was the logo directly after M2P); file deleted from /public/clients/slider/.
  - Standard Chartered added alphabetically after Speciale Invest, before Ted X — user-supplied logo converted to white silhouette, h 44. Slider now 68 logos.
- Verified via live DOM order + strip screenshots.

## Update v9 (2026-11-10)
- Clientele slider round 2:
  - Scaled DOWN: Ai Boomi (48→36), Airwallex (32→24), Scaler (48→36).
  - Scaled UP: Speciale Invest (55→70), Standard Chartered (44→56).
  - Zuari Cements logo replaced with user-supplied Zuari Cement (HeidelbergCement Group) mark → white silhouette, h 64 (88→64 since new mark includes text lockup).
- Verified via rendered DOM heights + strip screenshots.

## Update v10 (2026-11-10)
- Clientele slider round 3: Zuari Cements scaled UP (64→82), Mudhal VC scaled DOWN (48→34). Verified via rendered DOM heights.

## Update v11 (2026-11-12) — Major refinement
- CLIENTELE SLIDER:
  - Added 4 logos (GitLab, PowerHouse Ventures, IFC, Mac Admins India), replaced 2 (SingleStore w/o trailing bar, Oren Hydrocarbons shield w/ interior detail), all converted to white silhouettes matching existing style. Total 72 logos, strict A-Z.
  - Size tweaks: Airwallex 24, Ai Boomi 36, Scaler 36, CTO Talk 34, EOX 62 (down), Zuari 82, Speciale Invest 70, Standard Chartered 56, Mudhal VC 34.
  - Rebuilt Clientele.jsx: seamless infinite loop (GPU translate3d, wrap-around), hover-pause, click/touch drag with pointer capture + smooth resume, respects prefers-reduced-motion, prevents text/image selection.
- GLOBAL FOOTPRINT: switched map from flat NaturalEarth1 to realistic curved geoOrthographic globe (rotated to footprint, sphere ocean gradient + graticule, far-side pins hidden). All pins/panels/chips/count-ups preserved.
- NEW "OUR INTERNATIONAL FEATS" section on Projects page: 4 AI-generated sample concepts (Dubai Summit, NYC Launch, Milan Gala, Mexico City Fest) using Gemini image gen (universal key), structured in INTERNATIONAL_PROJECTS in content.js.
- Tested: 100% frontend pass, no console errors, no regressions.

## Update v11 (2026-11-12)
- Global Footprint map REVERTED from orthographic globe back to flat rectangular world map (geoNaturalEarth1) with proper continent/country outlines, per user request. Removed sphere/graticule/clipAngle and far-side pin-hiding logic.
- All 11 country anchor pins render at correct geographic positions.

## Update v12 (2026-11-12)
- Global Footprint map RESTYLED to match user reference: flat rectangular world map with WHITE country outlines (fill #ECECEC, dark stroke) on black background, red pins. geoNaturalEarth1 projection preserved.
- International Feats section MOVED from Projects page to HOME page, rendered under "Worlds We Shipped" (Work.jsx) as a sub-section with 4 cards in a 2-col grid.
- Fixed minor mobile overlap on card labels (flex-wrap).
- Tested: flat map, pins, country panel, 4 international cards — 100% pass.

## Update v13 (2026-11-12)
- Global Footprint map REVERTED from white-outline style back to original dark style: dark country shapes (#17171B) with subtle white strokes, red pins. All pins/panels/chips preserved.

## Update v12 (2026-11-12)
- Global Footprint map: switched to equirectangular (flat rectangular) projection. Pins are now proper MapPin teardrop icons (red, white center dot) with tips anchored exactly at lat/long via translate(-50%, -100%) and zero padding. Hidden first-city city-pin duplicates under anchors. Verified 100% by testing agent.
- International Feats section moved to home page under "Worlds We Shipped" (Work.jsx).

## Update v12 (2026-11-12)
- Oren Hydrocarbons logo: removed the bottom chevron/shield shape under the text (dropped last content row-band from source image6.png, re-cropped). Logo now shows shield mark + "Oren Hydrocarbons" text only.

## Update v13 (2026-11-13)
- International Feats: replaced the 4 AI-generated placeholder concepts with 3 REAL delivered projects from user-supplied Projects.docx:
  1. ORANGE RETAIL FINANCE — Annual Meet, Sri Lanka (int-orange-srilanka.jpg)
  2. ZUARI OFFSITE — Corporate Offsite, Bangkok (int-zuari-bangkok.jpg)
  3. IMOCHA — Corporate Conference, Dubai (int-imocha-dubai.jpg)
  All three images are real event photos supplied by the user, resized ≤1600w.
- Clientele slider: GitLab scaled down 40→30.

## Update v14 (2026-11-13)
- International Feats layout REDESIGNED to be distinct from the uniform Indian grid: asymmetric editorial grid — one tall feature card (Orange Retail Finance, Sri Lanka) on the left, two stacked cards (Zuari Offsite, Bangkok + IMocha, Dubai) on the right, each with an oversized ghost index number (01/02/03) that glows red on hover. Mobile stacks to single column. New FeatCard component in Work.jsx.

## Update v14 (2026-11-13)
- Team photos UPDATED with user-supplied portraits: Swaroop Krishna (man, blue suit) and Kiran Sarin (woman, beige top) — saved as webp, resized to 1000w.
- Team entrance ANIMATED: red wipe sweep + clip-path reveal + image scale-settle + name slide-up, staggered per member.
- Fixed backend/.env corruption (EMERGENT_LLM_KEY was glued onto OWNER_EMAIL line) — both now parse correctly.
- Project Brief form confirmed working: submits to /api/enquiries, saves to MongoDB, and sends notification email to OWNER_EMAIL=contact@runningdjango.in. NOTE: the managed email proxy currently returns 422 "undeliverable_recipient" for contact@runningdjango.in because the mailbox doesn't exist yet — the enquiry is still saved to DB. Once the mailbox is created at the domain host, emails will deliver. User chose to keep contact@runningdjango.in.

## Update v15 (2026-11-16)
- Added 3 real client testimonials: Ms. Subhashini V G (Genesys), Suresh Kumar (L&T IDPL), Mr. Umananda Mukherjee (The World Bank) — using existing white slider logos.
- Phone number replaced everywhere: +91 9543566777 → +91 98842 02700 (CONTACT + COMPANY).
- Global readability: word-spacing 0.14em added to body in index.css.
- PENDING: Swaroop photo replacement — the new attached image did NOT come through this turn (asset list unchanged). Current Swaroop photo = man in blue suit portrait from previous upload. Awaiting re-upload.

## Update v16 (2026-11-16)
- Swaroop Krishna portrait REPLACED with the re-uploaded photo (WhatsApp Image 2026-11-16 at 1.32.32 PM — navy suit, grey backdrop), resized to 1000x1333 webp at /team/swaroop-krishna.webp. Reveal animation (red wipe + clip reveal) applies as before.

## Update v17 (2026-11-16) — Agentic visual edits
- Hero: removed top label strip and SCROLL indicator button.
- Statement: removed "The Studio — Manifesto" overline.
- Capabilities: removed overline + description; cards now stay evenly aligned on hover (removed translate-y content shift, opacity-only reveal).
- GlobalFootprint: removed "Global Presence" overline.
- Work: removed "Selected Work" overline + project count label; removed "Beyond Borders" overline + description from International Feats; Orange project location now "Weligama, Sri Lanka".
- Testimonials: removed overline + "hover to pause" note.
- TeamPreview: portraits + name/role text reduced ~50%, centered in narrower container.
- Contact + Footer: phone number display removed everywhere.

## Update v18 (2026-11-17)
- Replaced 5 clientele logos with user-supplied files (replacement logos.docx), all traced to clean white silhouettes (median-filter denoise + edge smoothing, no grains): Apollo Hospitals, Audi, CPAAI (member mgi worldwide), Greaves Cotton (since 1859), Zuari Cement (HeidelbergCement Group wide lockup).
- Sizes kept consistent with the strip: Apollo 82, Audi 62, CPAAI 45, Greaves 74; Zuari adjusted 82→46 (new logo is a wide lockup).

## Update v19 (2026-11-17)
- Capabilities cards: title, tagline, description and tags now center-aligned in every card (per agentic edit).

## Update v20 (2026-11-17)
- Capabilities cards: titles now vertically aligned in a straight line across all 4 cards — title+tagline pinned to a fixed-height block anchored at card bottom; hover details (desc+tags) absolutely positioned above the title so they never shift it. Mobile order unchanged.

## Update v21 (2026-11-17)
- Clientele slider speed increased 20% (40→48 px/s). Movement remains smooth via rAF + translate3d GPU compositing. Verified live speed = 47.6 px/s.

## Update v22 (2026-11-17)
- Testimonials: name font text-sm→text-lg, company line 10px→12px, both now white (was grey/40).
- Contact form: field text sm→base, placeholders white/25→white/60, select placeholder brighter.
- About page: Swaroop & Kiran portraits now grayscale (grayscale filter on TeamGrid large images only; home preview stays in colour).
- Process section fully removed (import + usage from Home.jsx, Process.jsx deleted, no dangling refs).
- Clientele slider speed +40% (48→67 px/s, verified live 67.0).

## Update v23 (2026-11-17) — Agentic visual edits
- Contact: location chips text white + bigger; "Project Brief — 60 Seconds" label white + bigger (was red).
- Footer: nav links, email link and location links all white + bigger.
- TeamPreview (home): portraits now grayscale too (matches About page).
- Navbar: nav links white + bigger.

## Update v24 (2026-11-17) — Agentic visual edits
- Statement: "FROM AN IDEA" reduced to match other lines (11vw/9vw).
- GlobalFootprint: header description now white + semibold, with the events count in bold red.
- Contact: removed "Project Brief — 60 Seconds" label.
- Capabilities: removed card taglines (red micro-text under titles).
- Section spacing reduced moderately site-wide (Statement py-28/40→16/24, Capabilities/Work/GlobalFootprint/Testimonials/TeamPreview py-24/32→16/20, Clientele py-20/24→12/16, Contact py-24/36→16/24, World py-32→20).

## Update v25 (2026-11-17)
- Capabilities: removed the description paragraph from card hover state — hover now shows only the item tag chips.

## Update v26 (2026-11-18)
- About page: Swaroop & Kiran portraits halved (TeamGrid large mode constrained to lg:max-w-[620px], portrait display width ~288px).

## Update v27 (2026-11-18)
- About page: Leadership portraits now center-aligned (lg:mx-auto on TeamGrid large container).

## Update v28 (2026-11-19) — Agentic visual edits
- Statement: bottom copy now white + bold.
- Capabilities: replaced "Visualization & Engineering" with "Team Building & Offsites" (new AI image /capabilities/team-building.jpg, tags: Offsite Planning, Team Activities, Leadership Retreats, Destination Experiences); swapped positions 02↔03 so order is Creative Solutions, Event Management, Team Building & Offsites, Branding & Identity.
- TeamPreview (home): Swaroop pushed left, Kiran pushed right, looping partnership emblem between them (pulsing red rings + orbiting dot + Handshake icon + "Partners In Every Experience" label).

## Update v29 (2026-11-19) — Agentic visual edits
- TeamPreview: replaced small emblem with a big unique looping animation — rotating circular SVG text ring "RUNNING DJANGO • PARTNERS IN EVERY EXPERIENCE", counter-rotating dashed ring, two orbiting dots, pulsing handshake core.
- TeamPreview: new layout — Swaroop's name/role/bio to the LEFT of his image (right-aligned text), Kiran's to the RIGHT of her image (left-aligned text), bios shown under names. FounderSide component added; "Meet the Team" button removed.
- Contact: removed "Contact — No Brief Too Wild" overline.
- Verified desktop + mobile.

## Update v30 (2026-11-19)
- TeamPreview partner loop: removed duplicated "RUNNING DJANGO" in the rotating ring text; ring text and the label below now render in full white (was white/45 & white/40).

## Update v31 (2026-11-23)
- TEAM bios swapped: Swaroop (Founder) = "driving production, planning and flawless execution"; Kiran (Co-Founder) = "leading creative direction and experience design from Chennai".
- PartnerLoop ring text now fills the full circle evenly via textLength=527 + lengthAdjust="spacingAndGlyphs" — no gap, clear and balanced.

## Update v32 (2026-11-23)
- Swaroop portrait REPLACED with new uploaded photo (blue suit, grey backdrop), baked to grayscale, 1000x1333 webp at /team/swaroop-krishna.webp. Applies on home team section + About page.

## Update v33 (2026-11-24) — Agentic edits
- Statement copy updated to user's exact wording (creative design, precision engineering, relentless execution / "we build the worlds people walk into and never quite walk out of").
- Capabilities tags replaced with user's keyword sets: Creative Solutions (Ideation/Strategy/Storytelling/Innovation/Execution), Event Management (Production/Logistics/Curation/Coordination/Staging), Team Building & Offsites (Retreats/Workshops/Engagement/Alignment/Facilitation), Branding & Identity (Positioning/Visuals/Messaging/Guidelines/Architecture). Order confirmed: Creative Solutions first.
- TEAM bios updated to user's full versions (Swaroop: end-to-end production/strategic planning/flawless execution; Kiran: creative direction/spatial experience/client partnerships) — reflected on home + About via shared TEAM data.
- About creed: added "Ready to build a world your audience won't forget?" line; CTA button changed "PLAN YOUR EVENT" → "START A CONVERSATION".

## Update v34 (2026-11-25) — Agentic edits
- Capabilities order swapped: Event Management now 01 (first), Creative Solutions 02 (second); Team Building 03, Branding 04.
- Project renames (shared data, reflected on home Work + /projects): Zuari Offsite→HEIDELBERG LEADERSHIP OFFSITE, Altius→ALTIUS AWARDS, #10k Women→10000 WOMEN, Mangaldeep→ITC MANGALDEEP SIGMA AWARDS, Orange Retail Finance→ORANGE RETAIL CORPORATE OFFSITE, iMocha→IMOCHA GCC CUSTOMER MEET.

## Update v35 (2026-11-25) — Agentic edits
- About: removed the 3 creed sentences (Ideas/Design/Experiences) and reduced the section's vertical space; kept "Ready to build a world..." + CTA.
- Hero primary button: "Let's Create a New Event" → "Start a Conversation".
- Contact submit button: "GET A FREE CONSULTATION" → "START A CONVERSATION" (now uses CTA.plan).
- Navbar button already "START A CONVERSATION" (CTA.primary). All three CTAs now unified.

## Update v36 (2026-11-30)
- Projects: removed the 2-line tagline descriptions from all project cards (home Work ProjectCard, International FeatCard, and /projects ProjectRow); names now sit cleanly at card bottom.
- Contact form: last event-type option "Something Else Entirely" → "Custom Experience".
- About: added "LET'S BUILD / SOMETHING PEOPLE / WILL REMEMBER." heading under Kiran & Swaroop photos, matching the Contact form area typography (same font, size, line reveal).
- Location links: Bangalore → https://maps.app.goo.gl/D1JTh7pMGS5q9geb6, Dubai → https://maps.app.goo.gl/AUaAvbgu5ANjDf3W8.
