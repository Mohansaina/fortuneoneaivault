"use client";

import React, { useState, useEffect } from "react";
import {
  MessageSquare,
  Sparkles,
  Crown,
  Calendar,
  Shield,
  Clock,
  ArrowRight,
  CheckCircle2,
  Users,
  ChevronRight,
  Zap,
  Ticket,
  X,
  MapPin,
  ExternalLink,
  ChevronDown,
  Info,
  Play,
  Pause,
  ArrowUpRight,
  Check,
  HelpCircle,
  Volume2,
  TrendingUp,
  Star,
  Award,
  Gem,
  Compass,
  Layers,
  Send,
} from "lucide-react";
import { ChatInterface } from "@/components/ChatInterface";
import { TierDrawer } from "@/components/TierDrawer";
import { WaitlistModal } from "@/components/WaitlistModal";

const TICKER_SPEAKERS = [
  "TONY ROBBINS",
  "STEVEN BARTLETT",
  "GARY BRECKA",
  "KAYLA ITSINES",
  "NATALIE PIUCCO",
  "SHELLEY SULLIVAN",
  "PAUL SIDEROVSKI",
  "JOSEPH MCCLENDON III",
  "GIANNI MICHELINI",
];

const TOUR_CITIES = [
  {
    id: "sydney",
    name: "Sydney",
    venue: "Afterpay Arena (Qudos Bank Arena)",
    dates: "September 18 – 20, 2027",
    capacityStatus: "88% Allocated",
    remaining: 42,
    doors: "Doors open 7:00 AM • Fast-Track VIP Lane",
    tagline: "Flagship Australian Arena Experience",
    badge: "Selling Fast",
  },
  {
    id: "melbourne",
    name: "Melbourne",
    venue: "Rod Laver Arena",
    dates: "September 24 – 26, 2027",
    capacityStatus: "91% Allocated",
    remaining: 28,
    doors: "Doors open 7:00 AM • Fast-Track VIP Lane",
    tagline: "Premier High-Stakes Summit",
    badge: "Final 28 Seats",
  },
  {
    id: "brisbane",
    name: "Brisbane",
    venue: "Brisbane Entertainment Centre",
    dates: "October 1 – 3, 2027",
    capacityStatus: "76% Allocated",
    remaining: 65,
    doors: "Doors open 7:00 AM • Fast-Track VIP Lane",
    tagline: "Sunshine State Executive Gathering",
    badge: "Open Allocation",
  },
];

const WHAT_YOU_GET_ITEMS = [
  {
    num: "01",
    title: "Choose your city and",
    italicTitle: "event tier",
    desc: "Fortuna One runs city by city, with each city priced separately by tier. Choose the event experience that fits the room you want to be in.",
    action: "Explore Tiers",
    perk: "Select from VIP, Diamond, or Inner Circle credentials.",
    type: "drawer",
  },
  {
    num: "02",
    title: "Lifetime",
    italicTitle: "community access",
    desc: "Permanent access to the Fortuna One community. Not a subscription, not a trial. Once you're in, you're in. For life.",
    action: "Join Waitlist",
    perk: "Exclusive access to private founder channels & deal rooms.",
    type: "waitlist",
  },
  {
    num: "03",
    title: "All",
    italicTitle: "speakers & stages",
    desc: "Every session, every keynote, every stage. Full selected access to world-class faculty across the Fortuna One platform.",
    action: "View Schedule",
    perk: "Zero restricted sessions within your ticket credential.",
    type: "schedule",
  },
  {
    num: "04",
    title: "Ongoing",
    italicTitle: "masterminds",
    desc: "Structured live sessions inside the community platform, continuing long after the event ends. Accountability, strategy, and momentum built in.",
    action: "Learn More",
    perk: "Bi-weekly strategy check-ins & business accountability pods.",
    type: "chat",
  },
  {
    num: "05",
    title: "Exclusive speaker",
    italicTitle: "content",
    desc: "Deep-dives, frameworks, and exclusive content from Fortuna One faculty not available anywhere else on public platforms.",
    action: "Browse Content",
    perk: "Proprietary frameworks from Tony Robbins & Steven Bartlett.",
    type: "chat",
  },
  {
    num: "06",
    title: "Investor & network",
    italicTitle: "access",
    desc: "The Fortuna One network connects ambitious operators with active capital, high-net-worth investors, and institutional deal flow.",
    action: "Deal Network",
    perk: "Direct exposure to venture syndicates & enterprise capital.",
    type: "chat",
  },
];

const FACULTY_MEMBERS = [
  {
    id: "tony",
    category: "Wealth & Mastery",
    firstName: "Tony",
    lastName: "Robbins",
    role: "Author, Entrepreneur & Philanthropist",
    image: "/images/speaker-tony-clean.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
    bio: "#1 New York Times bestselling author and world's premier life & business strategist. Empowered 50M+ people across 100 countries over 4.5 decades.",
    topic: "The 7 Forces of Business Mastery, Wealth Psychology & Peak Performance",
    quote: "You don't get what you want in life; you get what you tolerate. Raise your standards in this room.",
    sessionTime: "Summit Day • 3:45 PM – 5:30 PM",
    badge: "Keynote Headliner",
  },
  {
    id: "steven",
    category: "AI & Modern Scale",
    firstName: "Steven",
    lastName: "Bartlett",
    role: "Speaker & Business Leader",
    image: "/images/speaker-steven-clean.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
    bio: "Founder of Social Chain and Flight Story, host of Europe's top business podcast 'The Diary of a CEO', and investor.",
    topic: "Modern Business Scaling, AI Transformation & Digital Audience Moats",
    quote: "The next decade belongs to companies that integrate AI with human brand moats faster than incumbents.",
    sessionTime: "Summit Day • 1:00 PM – 2:30 PM",
    badge: "Digital Moats",
  },
  {
    id: "gary",
    category: "Longevity & Biohacking",
    firstName: "Gary",
    lastName: "Brecka",
    role: "Founder of The Ultimate Human Wellness",
    image: "/images/speaker-gary-clean.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
    bio: "Human Biologist and leading expert on cellular wellness, genetic methylation, biohacking, and executive endurance.",
    topic: "Human Biology Optimization & Executive Stamina Without Burnout",
    quote: "The human body is capable of extraordinary performance when you remove cellular deficiencies.",
    sessionTime: "Summit Day • 10:15 AM – 11:45 AM",
    badge: "Human Biology",
  },
];

const TIER_PRICING = [
  {
    id: "VIP",
    name: "VIP Credential",
    badge: "Pre-Sale Window 1",
    price: "$1,495",
    currency: "AUD",
    period: "Per Ticket Allocation",
    desc: "For operators seeking fast-track venue access, premium workbook assets, and lifetime community access.",
    perks: [
      "Fast-Track VIP Entrance (Doors open 7:00 AM)",
      "Reserved Tier Seating within Arena Bowl",
      "Executive Summit Workbook & Strategy Kit",
      "Lifetime Access to Fortuna One Digital Network",
      "Limitless X Extended Mastermind Trial",
      "Full Keynote Stage Access",
    ],
    highlight: false,
    cta: "Join VIP Waitlist",
  },
  {
    id: "Diamond",
    name: "Diamond Access",
    badge: "Most Popular Choice",
    price: "$3,995",
    currency: "AUD",
    period: "Strictly 150 Seats / City",
    desc: "Front-row immersion with intimate private speaker dining, full coaching, and apex investor networking.",
    perks: [
      "Front-Row VIP Arena Seating (Closest to Stage)",
      "Exclusive Diamond Private Dinner with Keynotes",
      "Direct Access to Gianni Michelini & Paul Siderovski",
      "6 Full Months of Limitless X Business Coaching",
      "Private Diamond Lounge with Gourmet Catering",
      "Lifetime Community & Venture Deal Flow Access",
      "Priority Concierge Check-in Desk",
    ],
    highlight: true,
    cta: "Join Diamond Waitlist",
  },
  {
    id: "Inner Circle",
    name: "Inner Circle",
    badge: "Application Only",
    price: "$7,995",
    currency: "AUD",
    period: "Strictly 30 Seats / City",
    desc: "The room within the room. Private founder roundtables, personal introductions, and syndicate co-investments.",
    perks: [
      "Ultra-Exclusive Founder Mastermind Table",
      "Direct Personal Introductions to Capital Partners",
      "Dedicated Executive Concierge Host All Day",
      "Private Green Room & Speaker Backstage Access",
      "12 Months Executive Advisory & Quarterly Retreats",
      "All Diamond & VIP Privileges Included",
      "Co-Investment Syndicate Opportunities",
    ],
    highlight: false,
    cta: "Apply for Inner Circle",
  },
];

const SUMMIT_FAQS = [
  {
    q: "Can I bring a backpack or briefcase to the arena?",
    a: "No backpacks of any size are permitted into Afterpay Arena or host tour venues. Only small bags, clutches, or designer purses smaller than A4 paper size (210mm × 297mm) are allowed. The arena does not provide cloakroom storage.",
    tag: "Bag Policy",
  },
  {
    q: "Are the tour venues cashless?",
    a: "Yes. All Fortuna One Australian Tour venues operate as 100% cashless environments. All food, beverages, and merchandise counters accept EFTPOS, major credit cards, Apple Pay, and Google Pay only.",
    tag: "Payments",
  },
  {
    q: "What is the ticket refund and transfer policy?",
    a: "Under the Fortuna One Terms of Purchase and Australian Consumer Law (ACL), tickets are non-refundable for change of mind. You may transfer your ticket to a colleague or friend up to 10 days prior to the summit day via the support desk.",
    tag: "Ticketing",
  },
  {
    q: "Is there a minimum age requirement?",
    a: "Yes. Attendees must be at least 11 years of age. All guests under 18 years must hold a valid ticket and be accompanied by a ticket-holding adult at all times.",
    tag: "Entry Rules",
  },
  {
    q: "How does the Companion Card program work?",
    a: "Fortuna One proudly honours recognized government Companion Cards. When purchasing an eligible ticket, submit your Companion Card details to support@fortunaone.com.au for a complimentary companion pass and wheelchair seating.",
    tag: "Accessibility",
  },
];

const RECENT_REGISTRATIONS = [
  { name: "Marcus T.", role: "Managing Director", city: "Sydney", tier: "Diamond Access", time: "2m ago" },
  { name: "Elena V.", role: "Tech Founder", city: "Melbourne", tier: "VIP Credential", time: "5m ago" },
  { name: "David K.", role: "Principal Investor", city: "Brisbane", tier: "Inner Circle", time: "9m ago" },
];

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isTierDrawerOpen, setIsTierDrawerOpen] = useState(false);
  const [isWaitlistModalOpen, setIsWaitlistModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<"VIP" | "Diamond" | "Inner Circle" | "Garnet & Ruby">("VIP");
  const [selectedCity, setSelectedCity] = useState(TOUR_CITIES[0]);
  const [selectedSpeaker, setSelectedSpeaker] = useState<typeof FACULTY_MEMBERS[0] | null>(null);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [speakerFilter, setSpeakerFilter] = useState<"all" | "wealth" | "business" | "health">("all");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [liveToastIndex, setLiveToastIndex] = useState(0);
  const [showLiveToast, setShowLiveToast] = useState(true);

  // Live countdown to Tour Allocation Drop (Days, Hours, Minutes, Seconds)
  const [timeLeft, setTimeLeft] = useState({
    days: 48,
    hours: 14,
    minutes: 32,
    seconds: 19,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Subtle social proof rotation
  useEffect(() => {
    const toastTimer = setInterval(() => {
      setLiveToastIndex((prev) => (prev + 1) % RECENT_REGISTRATIONS.length);
    }, 8000);
    return () => clearInterval(toastTimer);
  }, []);

  const openWaitlist = (tier: "VIP" | "Diamond" | "Inner Circle" | "Garnet & Ruby" = "VIP") => {
    setSelectedTier(tier);
    setIsWaitlistModalOpen(true);
  };

  const playSyntheticChime = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.15); // A5
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.4);
    } catch {
      // Audio fallback
    }
  };

  const toggleAudio = (id: string) => {
    playSyntheticChime();
    if (playingAudioId === id) {
      setPlayingAudioId(null);
    } else {
      setPlayingAudioId(id);
    }
  };

  const filteredSpeakers = FACULTY_MEMBERS.filter((speaker) => {
    if (speakerFilter === "all") return true;
    if (speakerFilter === "wealth") return speaker.category.toLowerCase().includes("wealth");
    if (speakerFilter === "business") return speaker.category.toLowerCase().includes("ai") || speaker.category.toLowerCase().includes("scale");
    if (speakerFilter === "health") return speaker.category.toLowerCase().includes("longevity") || speaker.category.toLowerCase().includes("bio");
    return true;
  });

  const currentRegistration = RECENT_REGISTRATIONS[liveToastIndex];

  return (
    <div className="min-h-screen bg-[#050507] text-white selection:bg-[#D4AF37]/30 selection:text-white flex flex-col font-sans antialiased">
      
      {/* 1. Header Section - Matching Screenshot media_1795873712196_10e40192.jpg */}
      <header className="sticky top-0 z-40 bg-[#050507]/80 backdrop-blur-md border-b border-white/[0.06] px-6 sm:px-12 lg:px-16 py-4 flex items-center justify-between transition-all">
        {/* Left: Boxed Logo with Vertical Divider */}
        <a href="#" className="flex items-center group">
          <div className="border border-white/80 px-3.5 py-1.5 flex items-center gap-2.5 text-xs font-serif tracking-[0.25em] text-white uppercase font-bold group-hover:border-[#E5A93C] group-hover:text-[#E5A93C] transition-all">
            <span>FORTUNA</span>
            <span className="text-[10px] border-l border-white/50 pl-2 text-zinc-300 font-sans tracking-widest font-normal">ONE</span>
          </div>
        </a>

        {/* Right: Nav items (About, Speakers, Community, 2026, 2027, FAQs, Login) */}
        <div className="flex items-center gap-7">
          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-zinc-300">
            <a href="#about" className="hover:text-white transition-colors duration-200">About</a>
            <a href="#speakers" className="hover:text-white transition-colors duration-200">Speakers</a>
            <a href="#what-you-get" className="hover:text-white transition-colors duration-200">Community</a>
            <a href="#schedule" className="hover:text-white transition-colors duration-200">2026</a>
            <a href="#tour" className="hover:text-white transition-colors duration-200">2027</a>
            <a href="#faqs" className="hover:text-white transition-colors duration-200">FAQs</a>
          </nav>

          <div className="flex items-center gap-3">
            {/* VIP AI Concierge Live Desk Trigger */}
            <button
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#111116] hover:bg-[#1a1a24] text-zinc-200 border border-zinc-700/80 hover:border-[#E5A93C] transition-all cursor-pointer shadow-sm active:scale-95"
              aria-label="Open AI Concierge"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="tracking-wide">AI Concierge</span>
            </button>

            {/* Login button matching rounded outline */}
            <button
              onClick={() => openWaitlist("VIP")}
              className="px-4 py-1.5 rounded-lg text-xs font-medium border border-white/30 hover:border-white/70 bg-transparent text-white transition-colors cursor-pointer"
            >
              Login
            </button>
          </div>
        </div>
      </header>

      {/* 2. Hero Section - Matching Screenshot media_1795873712196_10e40192.jpg */}
      <section className="relative min-h-[85vh] flex flex-col justify-center items-center text-center px-4 sm:px-8 lg:px-12 py-20 overflow-hidden bg-[#050507]">
        {/* Cinematic Backdrop with Clean Ambient Lighting & Arena Bokeh */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <img
            src="/images/hero-clean.jpg"
            alt="Fortuna One Arena Atmosphere"
            className="w-full h-full object-cover object-center brightness-[0.72] contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/70 via-transparent to-[#050507]" />
          <div className="absolute inset-0 bg-[#050507]/30" />
        </div>

        {/* Clean Centerpiece Headline & CTAs */}
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center justify-center pt-8">
          
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-serif text-white font-normal tracking-tight leading-[1.14] mb-10">
            You&apos;re only one decision away<br />
            from a <em className="italic font-serif font-light text-zinc-100">completely different life.</em>
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            {/* Primary Gold CTA with Warm Glow */}
            <button
              onClick={() => openWaitlist("VIP")}
              className="w-full sm:w-auto px-7 py-3 bg-[#E5A93C] hover:bg-[#d99c2d] text-black font-semibold text-sm rounded-lg transition-all duration-300 shadow-[0_12px_40px_-6px_rgba(229,169,60,0.55)] hover:shadow-[0_16px_50px_-4px_rgba(229,169,60,0.7)] active:scale-95 cursor-pointer font-sans"
            >
              Join the 2027 waitlist
            </button>

            {/* Secondary Translucent Outline CTA */}
            <a
              href="#speakers"
              className="w-full sm:w-auto px-7 py-3 rounded-lg border border-white/20 bg-black/40 hover:bg-black/70 text-white font-medium text-sm transition-all duration-300 backdrop-blur-sm cursor-pointer flex items-center justify-center"
            >
              View speakers
            </a>
          </div>
        </div>
      </section>

      {/* 3. Horizontal Live Speaker Ticker */}
      <div className="w-full bg-[#08080b] py-3.5 border-y border-zinc-800/80 overflow-x-auto no-scrollbar touch-scroll">
        <div className="flex items-center justify-between min-w-[980px] px-8 text-[11px] font-semibold tracking-widest text-zinc-400 uppercase">
          {TICKER_SPEAKERS.map((name, idx) => (
            <span
              key={idx}
              onClick={() => setIsChatOpen(true)}
              className="hover:text-[#E5A93C] transition-colors px-3 cursor-pointer select-none flex items-center gap-2 group"
              title={`Ask Concierge about ${name}`}
            >
              <span>{name}</span>
              <span className="text-zinc-600 group-hover:text-[#E5A93C] text-[10px]">&bull;</span>
            </span>
          ))}
        </div>
      </div>

      {/* 4. "ABOUT FORTUNA ONE" Section */}
      <section id="about" className="py-24 px-6 sm:px-16 lg:px-24 bg-[#050507]">
        <div className="max-w-4xl mx-auto">
          <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#E5A93C] block mb-4">
            ABOUT FORTUNA ONE
          </span>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-normal text-white tracking-tight leading-[1.15] mb-8">
            This is not a conference.<br />
            It&apos;s the room you&apos;ve been <em className="italic font-serif">trying</em> to get into.
          </h2>

          <div className="space-y-5 text-sm sm:text-base text-zinc-300 font-normal leading-relaxed max-w-3xl">
            <p>
              Most events give you a burst of motivation and send you home with nothing but a lanyard. Fortuna One gives you the strategy, the frameworks, and the community to actually transform the way you think about wealth, business, and human peak performance.
            </p>
            <p>
              Your ticket is more than admission. It includes permanent access to a private network of high-performers, investors, and mentors who are actively scaling businesses at the highest level.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => setIsChatOpen(true)}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E5A93C] hover:underline cursor-pointer bg-[#111116] px-4 py-2.5 rounded-xl border border-zinc-800"
            >
              <span>Ask AI Concierge for event FAQs &amp; venue rules</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsTierDrawerOpen(true)}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-white cursor-pointer px-4 py-2.5 rounded-xl border border-zinc-800 hover:bg-zinc-900"
            >
              <span>View 2027 Schedule &amp; Keynotes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. "WHAT YOU GET / SERVICES" Section - Matching Screenshot media_1795873794914_e364d946.jpg */}
      <section id="what-you-get" className="relative bg-[#050507] border-t border-zinc-900 overflow-hidden">
        
        {/* Full-width Stage Handshake Banner (Tony Robbins & Gianni Michelini on Stage) */}
        <div className="relative min-h-[380px] sm:min-h-[460px] md:min-h-[500px] w-full flex items-center px-6 sm:px-16 lg:px-24 py-16 overflow-hidden">
          
          {/* Background image of the stage handshake */}
          <div className="absolute inset-0 z-0">
            <img
              src="/images/what-you-get-clean.jpg"
              alt="Gianni Michelini and Tony Robbins Live on Stage"
              className="w-full h-full object-cover object-right md:object-center brightness-[0.75] contrast-[1.05]"
            />
            {/* Smooth Vignette and Contrast Fade */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/75 to-transparent md:via-[#050507]/60" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#050507] via-transparent to-[#050507]" />
          </div>

          {/* Heading overlay exactly matching screenshot 2 */}
          <div className="relative z-10 max-w-2xl text-left">
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-[#E5A93C] block mb-3 sm:mb-4">
              WHAT YOU GET
            </span>
            <h3 className="text-3xl sm:text-5xl md:text-6xl font-serif text-white font-normal leading-[1.15]">
              Live on stage. Lifetime access.<br />
              <em className="italic font-serif">Real world results.</em>
            </h3>
          </div>
        </div>

        {/* 6 Services / What We Are Doing For Them Grid */}
        <div className="px-6 sm:px-16 lg:px-24 pb-28 pt-4">
          <div className="max-w-6xl mx-auto">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-800 bg-[#09090d]/90 rounded-2xl overflow-hidden shadow-2xl">
              {WHAT_YOU_GET_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="group p-8 sm:p-10 border-r border-b border-zinc-800 hover:bg-[#121218] transition-all flex flex-col justify-between cursor-pointer relative"
                  onClick={() => {
                    if (item.type === "drawer" || item.type === "schedule") setIsTierDrawerOpen(true);
                    else if (item.type === "waitlist") openWaitlist("VIP");
                    else setIsChatOpen(true);
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-mono text-zinc-500 font-bold">{item.num}</span>
                      <span className="text-[10px] text-zinc-500 group-hover:text-[#E5A93C] uppercase tracking-wider font-semibold transition-colors">
                        Service Deliverable
                      </span>
                    </div>

                    <h4 className="text-xl sm:text-2xl font-serif text-white font-normal mb-2 group-hover:text-[#E5A93C] transition-colors leading-snug">
                      {item.title} <em className="italic font-serif">{item.italicTitle}</em>
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mt-3 font-sans">
                      {item.desc}
                    </p>
                    <div className="mt-4 p-2.5 rounded-lg bg-[#0e0e14] border border-zinc-800/80 text-[11px] text-zinc-400 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item.perk}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between pt-4 border-t border-zinc-800/50 text-xs text-zinc-400 group-hover:text-white transition-colors">
                    <span className="font-semibold">{item.action}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 6. Tour Destination Configurator & Allocation Countdown Section */}
      <section id="tour" className="py-24 px-6 sm:px-16 lg:px-24 bg-[#08080c] border-t border-zinc-900">
        <div className="max-w-5xl mx-auto text-center">
          
          <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#E5A93C] block mb-3">
            2027 AUSTRALIAN TOUR ALLOCATIONS
          </span>
          <h3 className="text-3xl sm:text-5xl font-serif text-white font-normal leading-tight mb-4">
            Select your city &amp; secure priority status
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto mb-10">
            Each city features separate tier allocations. Waitlist members receive guaranteed 24-hour head start before general release.
          </p>

          {/* Countdown Clock */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-10 text-center">
            <div className="bg-[#111116] border border-white/[0.08] rounded-xl px-4 py-2.5 min-w-[70px] shadow-lg">
              <span className="text-xl sm:text-2xl font-mono font-bold text-white block">
                {String(timeLeft.days).padStart(2, "0")}
              </span>
              <span className="text-[9px] uppercase font-bold text-zinc-500 tracking-wider">Days</span>
            </div>
            <span className="text-zinc-600 font-mono font-bold text-lg">:</span>
            <div className="bg-[#111116] border border-white/[0.08] rounded-xl px-4 py-2.5 min-w-[70px] shadow-lg">
              <span className="text-xl sm:text-2xl font-mono font-bold text-white block">
                {String(timeLeft.hours).padStart(2, "0")}
              </span>
              <span className="text-[9px] uppercase font-bold text-zinc-500 tracking-wider">Hours</span>
            </div>
            <span className="text-zinc-600 font-mono font-bold text-lg">:</span>
            <div className="bg-[#111116] border border-white/[0.08] rounded-xl px-4 py-2.5 min-w-[70px] shadow-lg">
              <span className="text-xl sm:text-2xl font-mono font-bold text-white block">
                {String(timeLeft.minutes).padStart(2, "0")}
              </span>
              <span className="text-[9px] uppercase font-bold text-zinc-500 tracking-wider">Mins</span>
            </div>
            <span className="text-zinc-600 font-mono font-bold text-lg">:</span>
            <div className="bg-[#111116] border border-white/[0.08] rounded-xl px-4 py-2.5 min-w-[70px] shadow-lg">
              <span className="text-xl sm:text-2xl font-mono font-bold text-[#E5A93C] block">
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
              <span className="text-[9px] uppercase font-bold text-zinc-500 tracking-wider">Secs</span>
            </div>
          </div>

          {/* City Selection Cards */}
          <div className="w-full max-w-3xl mx-auto bg-[#0c0c11]/90 border border-white/[0.08] rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-2xl">
            <div className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 mb-3 text-left flex items-center justify-between px-1">
              <span className="flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#E5A93C]" />
                Select Tour Destination
              </span>
              <span className="text-[#E5A93C] flex items-center gap-1.5 font-semibold">
                <TrendingUp className="w-3.5 h-3.5" />
                {selectedCity.capacityStatus}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {TOUR_CITIES.map((city) => {
                const isSelected = selectedCity.id === city.id;
                return (
                  <button
                    key={city.id}
                    onClick={() => setSelectedCity(city)}
                    className={`p-4 rounded-xl text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "bg-gradient-to-b from-[#221c12] to-[#12100d] border border-[#E5A93C] shadow-lg shadow-amber-950/40 translate-y-[-1px]"
                        : "bg-[#121218] border border-white/[0.06] hover:bg-[#181822] text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-bold ${isSelected ? "text-[#E5A93C]" : "text-white"}`}>
                        {city.name}
                      </span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                        isSelected ? "bg-[#E5A93C]/20 text-[#E5A93C]" : "bg-zinc-800 text-zinc-400"
                      }`}>
                        {city.badge}
                      </span>
                    </div>
                    <span className="text-[11px] text-zinc-400 mt-2 truncate">
                      {city.venue.split("(")[0]}
                    </span>
                    <span className="text-[10px] text-zinc-500 mt-0.5 font-mono">
                      {city.dates.split(",")[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected City Live Metadata Strip */}
            <div className="mt-4 pt-3.5 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between text-xs text-zinc-400 gap-2 px-1">
              <div className="flex items-center gap-1.5 text-zinc-300">
                <Clock className="w-3.5 h-3.5 text-[#E5A93C]" />
                <span>{selectedCity.doors}</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-300 font-mono text-[11px] font-semibold">
                <Shield className="w-3.5 h-3.5" />
                <span>{selectedCity.remaining} VIP allocations remaining</span>
              </div>
            </div>

            <div className="mt-4 pt-3 flex items-center justify-center">
              <button
                onClick={() => openWaitlist("VIP")}
                className="px-6 py-2.5 bg-[#E5A93C] hover:bg-[#d4992a] text-black font-bold text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer shadow-lg"
              >
                Join {selectedCity.name} Waitlist Now
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 7. Keynote Faculty Showcase */}
      <section id="speakers" className="py-24 px-6 sm:px-16 lg:px-24 bg-[#050507] border-t border-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#E5A93C] block mb-2">
                KEYNOTE FACULTY
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif text-white font-normal">
                Apex leaders in business &amp; human performance
              </h3>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 bg-[#121217] p-1.5 rounded-xl border border-zinc-800 self-start sm:self-auto text-xs">
              <button
                onClick={() => setSpeakerFilter("all")}
                className={`px-3 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                  speakerFilter === "all" ? "bg-[#E5A93C] text-black font-semibold" : "text-zinc-400 hover:text-white"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSpeakerFilter("wealth")}
                className={`px-3 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                  speakerFilter === "wealth" ? "bg-[#E5A93C] text-black font-semibold" : "text-zinc-400 hover:text-white"
                }`}
              >
                Wealth
              </button>
              <button
                onClick={() => setSpeakerFilter("business")}
                className={`px-3 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                  speakerFilter === "business" ? "bg-[#E5A93C] text-black font-semibold" : "text-zinc-400 hover:text-white"
                }`}
              >
                Business &amp; AI
              </button>
              <button
                onClick={() => setSpeakerFilter("health")}
                className={`px-3 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                  speakerFilter === "health" ? "bg-[#E5A93C] text-black font-semibold" : "text-zinc-400 hover:text-white"
                }`}
              >
                Longevity
              </button>
            </div>
          </div>

          {/* Clean Speaker Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredSpeakers.map((speaker, idx) => {
              const isPlaying = playingAudioId === speaker.id;
              return (
                <div
                  key={idx}
                  className="group relative rounded-2xl overflow-hidden bg-[#111116] border border-zinc-800 hover:border-[#E5A93C]/60 transition-all duration-300 shadow-xl flex flex-col justify-between"
                >
                  <div 
                    className="aspect-[4/4.5] w-full overflow-hidden bg-zinc-900 relative cursor-pointer"
                    onClick={() => setSelectedSpeaker(speaker)}
                  >
                    <img
                      src={speaker.image}
                      alt={`${speaker.firstName} ${speaker.lastName}`}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = speaker.fallbackImage;
                      }}
                      className="w-full h-full object-cover object-top transition-all duration-500 scale-100 group-hover:scale-105"
                    />
                    
                    {/* Dark gradient overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e13] via-[#0e0e13]/40 to-transparent" />
                    
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/70 border border-zinc-700 text-amber-300 backdrop-blur-sm">
                        {speaker.badge}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-5 right-5">
                      <h4 className="text-2xl font-serif text-white font-normal group-hover:text-[#E5A93C] transition-colors">
                        {speaker.firstName} <em className="italic font-serif">{speaker.lastName}</em>
                      </h4>
                      <p className="text-xs text-zinc-300 mt-1 font-sans">
                        {speaker.role}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Audio Quote & Session Bar */}
                  <div className="p-4 bg-[#0e0e13] border-t border-zinc-800/80 space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-zinc-400">
                      <span className="flex items-center gap-1 text-zinc-300">
                        <Clock className="w-3 h-3 text-[#E5A93C]" />
                        {speaker.sessionTime}
                      </span>
                      <button
                        onClick={() => setSelectedSpeaker(speaker)}
                        className="text-[#E5A93C] hover:underline flex items-center gap-0.5 cursor-pointer font-semibold"
                      >
                        <span>Syllabus</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Audio quote snippet preview */}
                    <div className="p-2.5 rounded-xl bg-[#16161d] border border-zinc-800 flex items-center justify-between gap-3">
                      <button
                        onClick={() => toggleAudio(speaker.id)}
                        className={`p-2 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                          isPlaying
                            ? "bg-[#E5A93C] text-black"
                            : "bg-zinc-800 text-zinc-200 hover:text-white"
                        }`}
                        title="Preview Keynote Audio Snippet"
                      >
                        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      </button>

                      <div className="flex-1 truncate">
                        <span className="text-[10px] font-semibold text-zinc-300 block truncate">
                          &quot;{speaker.quote}&quot;
                        </span>
                        <span className="text-[9px] text-zinc-500">
                          {isPlaying ? "Live audio quote preview active..." : "Click to preview keynote quote"}
                        </span>
                      </div>

                      {isPlaying && (
                        <div className="flex items-end gap-0.5 h-4 shrink-0">
                          <span className="w-1 bg-[#E5A93C] h-full animate-bounce" />
                          <span className="w-1 bg-[#E5A93C] h-2/3 animate-bounce [animation-delay:0.2s]" />
                          <span className="w-1 bg-[#E5A93C] h-4/5 animate-bounce [animation-delay:0.4s]" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Interactive VIP Tier & Credential Pricing Matrix */}
      <section id="tiers" className="py-24 px-6 sm:px-16 lg:px-24 bg-[#08080c] border-t border-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#E5A93C] block mb-3">
              TICKET TIERS &amp; PRIVILEGES
            </span>
            <h3 className="text-3xl sm:text-5xl font-serif text-white font-normal leading-[1.2]">
              Choose the room you want to be in
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-3 max-w-lg mx-auto">
              Each city features separate tier allocations. Priority waitlist guarantees 24-hour head start before public release.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {TIER_PRICING.map((tier) => (
              <div
                key={tier.id}
                className={`p-6 sm:p-8 rounded-2xl flex flex-col justify-between transition-all duration-300 relative ${
                  tier.highlight
                    ? "bg-gradient-to-b from-[#18140c] via-[#100f0c] to-[#0a0a0d] border-2 border-[#E5A93C] shadow-2xl shadow-amber-950/40 translate-y-[-2px]"
                    : "bg-[#0e0e13] border border-zinc-800 hover:border-zinc-700"
                }`}
              >
                {tier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#E5A93C] text-black font-bold text-[10px] tracking-wider uppercase shadow">
                    Most Popular Choice
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#E5A93C]">
                      {tier.badge}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {tier.period}
                    </span>
                  </div>

                  <h4 className="text-2xl font-serif font-bold text-white mb-2">
                    {tier.name}
                  </h4>
                  <div className="flex items-baseline gap-1.5 mb-4">
                    <span className="text-3xl sm:text-4xl font-bold font-mono text-white">
                      {tier.price}
                    </span>
                    <span className="text-xs text-zinc-400 font-mono">
                      {tier.currency}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                    {tier.desc}
                  </p>

                  <div className="space-y-3 pt-4 border-t border-zinc-800/80 mb-8">
                    {tier.perks.map((perk, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="w-4 h-4 text-[#E5A93C] shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => openWaitlist(tier.id as any)}
                  className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-95 ${
                    tier.highlight
                      ? "bg-gradient-to-r from-[#D4AF37] via-[#E5A93C] to-[#ca8a04] hover:brightness-110 text-black shadow-lg shadow-amber-900/30"
                      : "bg-[#16161d] hover:bg-zinc-800 text-white border border-zinc-700"
                  }`}
                >
                  <span>{tier.cta}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Interactive Summit Schedule & Agenda Section */}
      <section id="schedule" className="py-24 px-6 sm:px-16 lg:px-24 bg-[#050507] border-t border-zinc-900">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#E5A93C] block mb-2">
              SUMMIT TIMETABLE
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif text-white font-normal">
              Hour-by-hour executive execution
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2">
              Doors open strictly at 7:00 AM. Fast-track VIP entry lanes active at Afterpay Arena.
            </p>
          </div>

          <div className="space-y-3">
            {[
              {
                time: "07:00 AM",
                title: "VIP & Diamond Priority Doors Open",
                desc: "Registration, lanyard collection, executive workbook pickup, and premium lounge networking.",
                tier: "All Tiers",
              },
              {
                time: "08:30 AM – 09:45 AM",
                title: "Opening Vision: Gianni Michelini & Paul Siderovski",
                desc: "The 2027 Macro Economic Moat: Capital Allocation, High-Stakes Operations & Market Execution.",
                tier: "All Tiers",
              },
              {
                time: "10:15 AM – 11:45 AM",
                title: "Gary Brecka: Human Biology Optimization",
                desc: "Cellular methylation, genetic optimization, and sustaining 14-hour executive stamina without adrenal crash.",
                tier: "All Tiers",
              },
              {
                time: "01:00 PM – 02:30 PM",
                title: "Steven Bartlett: Modern Scale & AI Moats",
                desc: "Scaling digital audience moats, automated distribution pipelines, and AI enterprise integration.",
                tier: "All Tiers",
              },
              {
                time: "03:45 PM – 05:30 PM",
                title: "Tony Robbins: The 7 Forces of Business Mastery",
                desc: "Breakthrough psychology, exponential strategic innovations, and engineering lasting enterprise value.",
                tier: "All Tiers",
              },
              {
                time: "06:30 PM – 09:30 PM",
                title: "Diamond & Inner Circle Private Mastermind & Dinner",
                desc: "Exclusive private dining with keynote speakers, Gianni Michelini, Paul Siderovski, and apex investors.",
                tier: "Diamond & Inner Circle Only",
              },
            ].map((slot, sIdx) => (
              <div
                key={sIdx}
                className="p-4 sm:p-5 rounded-2xl bg-[#0f0f15] border border-zinc-800 hover:border-zinc-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-4">
                  <div className="px-3 py-1.5 rounded-lg bg-[#181822] border border-zinc-700 font-mono text-xs font-bold text-[#E5A93C] shrink-0">
                    {slot.time}
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-serif font-bold text-white">
                      {slot.title}
                    </h4>
                    <p className="text-xs text-zinc-400 mt-1">
                      {slot.desc}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
                  <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${
                    slot.tier.includes("Diamond")
                      ? "bg-amber-950/40 text-amber-300 border-amber-600/40"
                      : "bg-zinc-800 text-zinc-300 border-zinc-700"
                  }`}>
                    {slot.tier}
                  </span>
                  <button
                    onClick={() => setIsChatOpen(true)}
                    className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 cursor-pointer"
                    title="Ask Concierge about this session"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Interactive FAQs Accordion */}
      <section id="faqs" className="py-24 px-6 sm:px-16 lg:px-24 bg-[#08080c] border-t border-zinc-900">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#E5A93C] block mb-2">
                CRITICAL EVENT FAQS
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif text-white font-normal">
                Everything you need to know before summit day
              </h3>
            </div>
            <button
              onClick={() => setIsChatOpen(true)}
              className="text-xs text-[#E5A93C] font-semibold hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
            >
              <span>Ask AI Concierge other questions</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {SUMMIT_FAQS.map((faq, fIdx) => {
              const isOpen = openFaqIndex === fIdx;
              return (
                <div
                  key={fIdx}
                  className="rounded-2xl bg-[#0d0d12] border border-zinc-800 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : fIdx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-zinc-900/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
                        {faq.tag}
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {faq.q}
                      </span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform ${isOpen ? "rotate-180 text-[#E5A93C]" : ""}`} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-zinc-800/60 bg-[#09090d]">
                      <p>{faq.a}</p>
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          onClick={() => setIsChatOpen(true)}
                          className="text-[11px] font-semibold text-[#E5A93C] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <MessageSquare className="w-3 h-3" />
                          <span>Ask Concierge to elaborate on this policy</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. "Fortune Favours the Bold" Arena Section */}
      <section className="relative py-32 px-6 sm:px-12 text-center bg-[#050507] overflow-hidden border-t border-zinc-900">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-[#ca8a04]/10 via-[#E5A93C]/18 to-[#ca8a04]/10 rounded-full blur-[150px]" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-serif text-white font-normal mb-2 leading-tight">
            Fortune favours the <br />
            <em className="italic font-serif text-[#E5A93C]">bold</em>
          </h2>
          <p className="text-sm text-zinc-300 mt-4 mb-8 max-w-lg mx-auto leading-relaxed">
            September 2027 Australian Tour (Sydney &bull; Melbourne &bull; Brisbane). Register priority access before general allocations are exhausted.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => openWaitlist("VIP")}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[#D4AF37] via-[#E5A93C] to-[#ca8a04] hover:brightness-110 text-black font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-2xl active:scale-95"
            >
              Join the 2027 waitlist
            </button>
            <button
              onClick={() => setIsChatOpen(true)}
              className="w-full sm:w-auto px-6 py-3.5 bg-black/60 hover:bg-zinc-900 text-white border border-zinc-700 text-xs font-semibold uppercase tracking-wider rounded-xl transition-all cursor-pointer"
            >
              Ask AI Concierge
            </button>
          </div>
        </div>
      </section>

      {/* 12. Official Fortuna One 4-Column Footer */}
      <footer className="mt-auto py-16 px-6 sm:px-16 lg:px-24 bg-black border-t border-zinc-800 text-xs text-zinc-400">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">
            
            {/* Boxed F Logo */}
            <div>
              <div className="w-12 h-12 border border-white flex items-center justify-center font-serif text-2xl font-bold text-white mb-6">
                F
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-zinc-400">
                <a href="#" className="hover:text-white transition-colors">Facebook</a>
                <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-white transition-colors">TikTok</a>
                <a href="#" className="hover:text-white transition-colors">YouTube</a>
              </div>
            </div>

            {/* Nav 1 */}
            <div className="space-y-3">
              <div><a href="#" className="hover:text-white transition-colors">Home</a></div>
              <div><a href="#about" className="hover:text-white transition-colors">About</a></div>
              <div><a href="#speakers" className="hover:text-white transition-colors">Speakers</a></div>
              <div><a href="#tiers" className="hover:text-white transition-colors">VIP Tiers</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Limitless X</a></div>
            </div>

            {/* Nav 2 */}
            <div className="space-y-3">
              <div><a href="#schedule" className="hover:text-white transition-colors">2026 Summit</a></div>
              <div><a href="#tour" className="text-[#E5A93C] font-semibold hover:text-amber-300 transition-colors">2027 Tour</a></div>
              <div><a href="#faqs" className="hover:text-white transition-colors">FAQs</a></div>
              <div>
                <button
                  onClick={() => setIsTierDrawerOpen(true)}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  VIP Tier Guide
                </button>
              </div>
            </div>

            {/* Legal */}
            <div className="space-y-3">
              <div><a href="#" className="hover:text-white transition-colors">Terms of Purchase</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Refund &amp; ACL Policy</a></div>
              <div><a href="mailto:support@fortunaone.com.au" className="hover:text-white transition-colors">Contact Support</a></div>
            </div>
          </div>

          <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
            <div>
              &copy; {new Date().getFullYear()} Fortuna One. All rights reserved.
            </div>
            <div>
              Official VIP Support Desk: <span className="text-zinc-300 font-mono">support@fortunaone.com.au</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Live Social Proof Toast */}
      {showLiveToast && (
        <div className="fixed bottom-6 left-6 z-40 hidden sm:flex items-center gap-3 p-3 rounded-2xl bg-[#111116]/95 border border-zinc-800 text-xs shadow-2xl backdrop-blur-md max-w-sm animate-in slide-in-from-bottom duration-300">
          <div className="w-8 h-8 rounded-full bg-[#E5A93C]/20 border border-[#E5A93C]/40 flex items-center justify-center text-[#E5A93C] shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div className="flex-1 truncate">
            <div className="flex items-center gap-1.5 text-zinc-200 font-medium truncate">
              <span>{currentRegistration.name}</span>
              <span className="text-[10px] text-zinc-500 font-normal">({currentRegistration.role})</span>
            </div>
            <div className="text-[11px] text-[#E5A93C] truncate">
              Reserved {currentRegistration.tier} &bull; {currentRegistration.city}
            </div>
          </div>
          <button
            onClick={() => setShowLiveToast(false)}
            className="p-1 text-zinc-500 hover:text-zinc-300 rounded cursor-pointer"
            aria-label="Dismiss toast"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button for AI Concierge */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="relative group px-4 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5A93C] to-[#CA8A04] text-black shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2 border border-amber-300/60 font-semibold"
          aria-label="Open AI Concierge"
        >
          <div className="relative flex items-center gap-2">
            <MessageSquare className="w-5 h-5 fill-black" />
            <span className="text-xs font-bold tracking-wider uppercase">
              {isChatOpen ? "Close Desk" : "VIP Concierge"}
            </span>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
            </span>
          </div>
        </button>
      </div>

      {/* Speaker Bio & Keynote Syllabus Interactive Modal */}
      {selectedSpeaker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-lg bg-[#111116] border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl text-zinc-100">
            <button
              onClick={() => setSelectedSpeaker(null)}
              className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white rounded-full bg-zinc-800/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-5">
              <img
                src={selectedSpeaker.image}
                alt={`${selectedSpeaker.firstName} ${selectedSpeaker.lastName}`}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = selectedSpeaker.fallbackImage;
                }}
                className="w-20 h-20 rounded-xl object-cover object-top border border-zinc-700 shadow"
              />
              <div>
                <h3 className="text-2xl font-serif text-white font-bold">
                  {selectedSpeaker.firstName} <em className="italic font-serif">{selectedSpeaker.lastName}</em>
                </h3>
                <p className="text-xs text-[#E5A93C] font-semibold mt-0.5">{selectedSpeaker.role}</p>
                <span className="text-[10px] text-zinc-400 font-mono mt-1 block">
                  {selectedSpeaker.sessionTime}
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-[#171720] rounded-xl border border-zinc-800 text-xs mb-4">
              <strong className="text-white block mb-1">Keynote Masterclass Topic:</strong>
              <p className="text-zinc-300 leading-relaxed">&quot;{selectedSpeaker.topic}&quot;</p>
            </div>

            <div className="p-3 bg-[#0c0c10] rounded-xl border border-zinc-800/60 text-xs mb-4">
              <span className="text-[#E5A93C] font-semibold block mb-0.5">Keynote Quote:</span>
              <p className="text-zinc-300 italic">&quot;{selectedSpeaker.quote}&quot;</p>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed mb-6 font-sans">
              {selectedSpeaker.bio}
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setSelectedSpeaker(null);
                  setIsChatOpen(true);
                }}
                className="flex-1 py-3 bg-[#E5A93C] hover:bg-[#d6982b] text-black font-semibold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg transition-transform active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Ask AI Concierge About Session</span>
              </button>
              <button
                onClick={() => {
                  setSelectedSpeaker(null);
                  openWaitlist("VIP");
                }}
                className="px-4 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs rounded-xl cursor-pointer"
              >
                Reserve Seat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sliding AI Concierge Drawer */}
      {isChatOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-xl bg-[#09090B] h-full shadow-2xl flex flex-col border-l border-[#27272A] animate-in slide-in-from-right duration-300">
            <ChatInterface onClose={() => setIsChatOpen(false)} />
          </div>
        </div>
      )}

      {/* Tier Drawer & Modal */}
      <TierDrawer
        isOpen={isTierDrawerOpen}
        onClose={() => setIsTierDrawerOpen(false)}
        onSelectTier={(tier) => openWaitlist(tier)}
      />

      <WaitlistModal
        isOpen={isWaitlistModalOpen}
        onClose={() => setIsWaitlistModalOpen(false)}
        defaultTier={selectedTier}
      />
    </div>
  );
}
