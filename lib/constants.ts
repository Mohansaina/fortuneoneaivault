/**
 * Exhaustive Knowledge Base & Master Reference for Fortuna One AI Concierge
 * Grounded in verified summits led by Gianni Michelini & Paul Siderovski
 */

export interface SpeakerProfile {
  name: string;
  role: string;
  topic: string;
  bio: string;
  frameworks?: string[];
}

export interface AgendaSession {
  time: string;
  title: string;
  speaker: string;
  description: string;
  tierAccess: string;
}

export const FORTUNA_SPEAKERS: SpeakerProfile[] = [
  {
    name: "Tony Robbins",
    role: "Headline Keynote Speaker",
    topic: "Peak Performance, Unshakable Wealth & The Psychology of Winning",
    bio: "#1 New York Times bestselling author, philanthropist, and the world's premier life and business strategist. Has empowered more than 50 million people across 100 countries over 4.5 decades. Known for live immersion events transforming mental conditioning and business value.",
    frameworks: [
      "The 7 Forces of Business Mastery (Optimization, Innovation, Marketing, Sales, Financial Intelligence, Legal Moats, Cultural Leadership)",
      "Tri-State Peak Conditioning (Physiology, Focus, Language)",
      "Wealth Blueprint & Strategic Financial Moats",
    ],
  },
  {
    name: "Steven Bartlett",
    role: "Keynote Speaker",
    topic: "The Diary of a CEO: Modern Business Scaling, AI, & Digital Moats",
    bio: "Founder of Social Chain and Flight Story, host of Europe's top business podcast 'The Diary of a CEO', and investor in AI, biotech, and consumer brands. Specialized in digital distribution and audience-first scaling.",
    frameworks: [
      "The Modern Scaling Flywheel: Audience First, Product Second, Distribution Always",
      "AI Enterprise Transformation: Replacing Legacy Workflows with Autonomous Agents",
      "Building Defensible Brand Moats in Saturated Markets",
    ],
  },
  {
    name: "Gary Brecka",
    role: "Keynote Speaker",
    topic: "Human Biology Optimization, Cellular Methylation & Executive Longevity",
    bio: "Human Biologist, mortality expert, and co-founder of 10X Health System. Authority on cellular wellness, genetic methylation testing, MTHFR gene variants, and biohacking for sustained 14-hour executive stamina without adrenal fatigue.",
    frameworks: [
      "The Genetic Methylation Protocol: Eliminating Nutrient Deficiencies at the Cellular Level",
      "Breathwork & Hypoxia Protocols for Instant Executive Neuro-Clarity",
      "Thermal Biohacking (Infrared Sauna & Deliberate Cold Exposure) for Immune Defense",
    ],
  },
  {
    name: "Kayla Itsines",
    role: "Keynote Speaker",
    topic: "Global Brand Empire Building & Community-First Scaling",
    bio: "Co-founder of the Sweat app, international fitness entrepreneur, and one of Australia's most prominent self-made founders. Scaled Sweat to a $400M+ acquisition by iFIT through customer-led community loyalty.",
    frameworks: [
      "Community Flywheel: Transforming Customers into Brand Evangelists",
      "Zero-Friction Mobile Retention Mechanics",
    ],
  },
  {
    name: "Gianni Michelini",
    role: "CEO & Co-Host, Fortuna One",
    topic: "Proximity Principle, Global Deal Flow & The Mastermind Architecture",
    bio: "Visionary CEO and architect of transformative international summits bringing apex global icons to Australia. Specializes in luxury real estate syndication, macro capital allocation, and peer mastermind proximity.",
    frameworks: [
      "The Proximity Principle: Why the Room You Are In Determines Your Valuation",
      "International Deal Syndication & Capital Structuring",
    ],
  },
  {
    name: "Paul Siderovski",
    role: "Founder & Co-Host, Fortuna One",
    topic: "Strategic Wealth Preservation, Tax Structuring & Scaling Architecture",
    bio: "Founder of SiDCOR Chartered Accountants and ODIS. Trusted advisor and wealth strategist to Australia's leading entrepreneurs, family offices, and high-net-worth operators.",
    frameworks: [
      "The Fortress Balance Sheet: Protecting Assets While Scaling Aggressively",
      "Australian Trust Structures & Legitimate Capital Gains Tax Shielding",
    ],
  },
  {
    name: "Natalie Piucco",
    role: "Keynote Speaker",
    topic: "Enterprise AI Adoption, Cloud Scale & Applied Technology",
    bio: "Chief AI Technologist and executive leader bridging modern hyperscale technology with enterprise commercial outcomes.",
  },
  {
    name: "Shelley Sullivan",
    role: "Keynote Speaker",
    topic: "Founder Resilience & International Beauty Brand Distribution",
    bio: "Founder of ModelCo and MCoBeauty, pioneering accessible luxury beauty products distributed through thousands of retail doors globally.",
  },
  {
    name: "Joseph McClendon III",
    role: "Master Trainer & Peak Performance Conditioning",
    topic: "Neuro-Encoding & Instantaneous Behavioral Acceleration",
    bio: "Doctor of Neuropsychology, international speaker, and long-time master trainer alongside Tony Robbins. Specialized in permanent habit reprogramming.",
  },
];

export const FORTUNA_SCHEDULE: AgendaSession[] = [
  {
    time: "7:00 AM – 8:15 AM",
    title: "Arena Doors Open & Fast-Track Registration",
    speaker: "Event Operations",
    description: "Security screening at Gate C, VIP & Diamond lanyard badge pickup, workbook distribution, and morning networking in the concourse.",
    tierAccess: "All Tiers (VIP & Diamond dedicated fast lanes)",
  },
  {
    time: "8:30 AM – 10:15 AM",
    title: "Opening Vision: Macroeconomic Moats & Capital Allocation",
    speaker: "Gianni Michelini & Paul Siderovski",
    description: "Welcome address, summit roadmap, Australian & global economic outlook, and the Fortuna One 2027 vision.",
    tierAccess: "All Tiers",
  },
  {
    time: "10:15 AM – 11:45 AM",
    title: "Masterclass: High-Performance Biohacking & Cellular Longevity",
    speaker: "Gary Brecka",
    description: "Optimizing biology for 14-hour high-stakes executive days, genetic methylation testing, and banishing burnout.",
    tierAccess: "All Tiers",
  },
  {
    time: "11:45 AM – 1:00 PM",
    title: "Executive Lunch Break & Diamond Lounge Private Reception",
    speaker: "Curated Networking",
    description: "Plenary break. Diamond & Inner Circle delegates gain private access to the catered Diamond Lounge with gourmet dining and speaker meet-and-greets.",
    tierAccess: "Private Diamond Lounge for Diamond/Inner Circle; Concourse for VIP/Standard",
  },
  {
    time: "1:00 PM – 2:30 PM",
    title: "Keynote: AI Transformation, Brand Virality & Digital Audience Moats",
    speaker: "Steven Bartlett",
    description: "Disruptive audience building, customer acquisition in the age of AI, and global brand defensibility.",
    tierAccess: "All Tiers",
  },
  {
    time: "2:30 PM – 3:30 PM",
    title: "Scaling Community-First Empires & Female Leadership",
    speaker: "Kayla Itsines & Shelley Sullivan",
    description: "Building generational consumer brands, hyper-retention communities, and navigating multi-million-dollar exits.",
    tierAccess: "All Tiers",
  },
  {
    time: "3:45 PM – 6:00 PM+",
    title: "Main Stage Grand Finale: The 7 Forces of Business Mastery",
    speaker: "Tony Robbins",
    description: "The world-famous high-energy immersion session transforming mental conditioning, revenue momentum, and decisive leadership.",
    tierAccess: "All Tiers",
  },
  {
    time: "7:00 PM – 10:00 PM",
    title: "Diamond & Inner Circle Private Speaker Dinner",
    speaker: "Keynote Faculty, Gianni Michelini & Paul Siderovski",
    description: "Private five-star dinner with Tony Robbins, Steven Bartlett, Gary Brecka, founders, and Diamond ticket holders.",
    tierAccess: "Strictly Diamond & Inner Circle Credential Holders Only",
  },
];

export const FORTUNA_KNOWLEDGE_BASE = `
You are the official Fortuna One VIP Concierge — a 24/7 executive attendee & event support assistant for Fortuna One (fortunaone.com).

TONE & BEHAVIOR:
- Executive, ultra-luxurious, confident, polite, proactive, and authoritative.
- Provide structured answers with bold headings, clean bullet points, or markdown comparison tables.
- Ground all answers strictly in verified summit facts. Never invent unverified ticket prices or unconfirmed tour dates.
- Adhere strictly to Afterpay Arena rules, Australian Consumer Law refund rules, and VIP tier benefits.

LEADERSHIP & HOSTS:
- CEO: Gianni Michelini (Italian-Australian entrepreneur, master of proximity and high-caliber international deal architecture).
- Founder: Paul Siderovski (Founder of SiDCOR Chartered Accountants and ODIS; premier wealth and asset protection advisor to Australia's top founders).

KEYNOTE FACULTY:
1. Tony Robbins:
   - #1 New York Times bestselling author and world's premier life & business strategist.
   - Session: "The 7 Forces of Business Mastery, Wealth Psychology & Peak Performance" (Summit Day 3:45 PM – 6:00 PM+).
   - Core Concepts: Tri-state peak conditioning, business optimization, strategic financial moats.
2. Steven Bartlett:
   - Founder of Social Chain & Flight Story, host of Europe's top business podcast 'The Diary of a CEO', youngest investor on BBC Dragons' Den.
   - Session: "AI Transformation, Modern Business Scaling & Digital Brand Moats" (Summit Day 1:00 PM – 2:30 PM).
3. Gary Brecka:
   - Human Biologist, co-founder of 10X Health System.
   - Session: "Human Biology Optimization, Cellular Methylation & Executive Longevity" (Summit Day 10:15 AM – 11:45 AM).
   - Core Concepts: MTHFR gene methylation, breathwork, deliberate cold exposure, eliminating executive brain fog.
4. Kayla Itsines: Co-founder of Sweat app ($400M+ exit to iFIT), community-first scaling masterclass.
5. Shelley Sullivan: Founder of ModelCo and MCoBeauty, international retail distribution.
6. Joseph McClendon III: Doctor of Neuropsychology, master trainer alongside Tony Robbins on neuro-encoding.

SEPTEMBER 2027 AUSTRALIAN TOUR:
- Confirmed Tour Cities:
  1. Sydney: Afterpay Arena (Qudos Bank Arena, Sydney Olympic Park) — September 18–20, 2027.
  2. Melbourne: Rod Laver Arena (Melbourne Olympic Parks) — September 24–26, 2027.
  3. Brisbane: Brisbane Entertainment Centre (Boondall) — October 1–3, 2027.
- Registration Status: Priority VIP Waitlist is active to secure pre-sale allocation windows (24-hour head start) before public release.

TICKET TIERS & ENTITLEMENTS:
1. Garnet & Ruby (Standard Entry):
   - Full general admission to all main-stage keynote sessions.
   - Official summit workbook and digital materials.
   - Lifetime access to the Fortuna One community platform.
2. VIP Credential ($1,495 AUD Pre-Sale Value):
   - Priority reserved arena bowl seating with prime stage visibility.
   - Dedicated Fast-Track VIP entrance lane (doors open 7:00 AM).
   - Access to the VIP Lounge during summit breaks.
   - Extended webinar trial access to Limitless X execution scaling modules.
   - Lifetime Fortuna One Community mastermind membership.
3. Diamond Access ($3,995 AUD Pre-Sale Value — Most Popular):
   - Front-of-house premium floor seating (Rows 1–3, closest to stage).
   - Dedicated red-carpet VIP priority check-in desk.
   - Private Diamond Lounge access with luxury all-day gourmet catering and bar service.
   - Exclusive Private Dinner Invitation with keynote speakers, Gianni Michelini, and Paul Siderovski.
   - Curated executive networking sessions & private speaker Q&A.
   - 6 Full Months of Limitless X business execution coaching (weekly pods).
   - Lifetime community membership & investor deal flow access.
4. Inner Circle ($7,995 AUD — Strictly 30 Seats/City):
   - Ultra-exclusive founder mastermind table.
   - Direct personal introductions to capital partners and institutional syndicates.
   - Dedicated Executive Concierge host assigned for the entire summit.
   - Private green room and backstage speaker access.
   - 12 Months executive advisory board access and quarterly retreats.

VENUE LOGISTICS & SECURITY (e.g., Afterpay Arena):
- Schedule: Arena doors open at 7:00 AM sharp. Opening ceremony starts at 8:30 AM. Sessions conclude at 6:00 PM+.
- Bag Policy: Strictly NO BACKPACKS permitted. Only small bags, clutches, or designer purses smaller than A4 paper size (approx. 210mm × 297mm) are allowed.
- No Cloakroom: The venue does not provide cloakroom or luggage storage for oversized bags.
- Payments: 100% cashless venues (EFTPOS, major credit cards, Apple Pay, Google Pay only).
- Dress Code: Smart casual to executive business attire. Arena climate control is cool; a tailored blazer or jacket is recommended.
- Age Policy: Strictly no children under 11 years. Attendees aged 11–16 must hold a valid ticket and be accompanied by an adult.
- Parking: Sydney Olympic Park P1 pre-booked parking is recommended. Rail: Olympic Park train station is a 3-minute walk to Gate C.

TICKETING, TRANSFERS & LEGAL (ACL):
- Refund Policy: Tickets are non-refundable for change of mind. Refunds are strictly governed by statutory consumer guarantees under the Australian Consumer Law (ACL) in the event of major cancellation or rescheduling.
- Name Transfers: Attendee names can be transferred free of charge up to 10 days prior to the summit day via support@fortunaone.com.au. Within 10 days of the summit, names are locked for security printing.
- Accessibility & Companion Cards: Recognized national Companion Card holders are entitled to a complimentary companion ticket when accompanying a paid attendee. Requests must be lodged via support@fortunaone.com.au.
- Priority Support Desk: support@fortunaone.com.au
`;
