"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { CheckCircle2, ArrowUpRight, ShieldCheck } from "lucide-react";

/* ─── Vector SVG Logos ────────────────────────────────────────── */

// 1. GAME ON SOLUTIONS LOGO (Speedometer "GO")
const GameOnLogo = ({ active }: { active: boolean }) => (
  <svg viewBox="0 0 240 80" className="h-10 md:h-12 w-auto transition-all duration-300" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g className={active ? "text-[#16A34A]" : "text-[#94A3B8] group-hover:text-[#16A34A]"} style={{ transition: "color 0.3s ease" }}>
      {/* Stylized 'G' */}
      <path 
        d="M 50,40 A 25,25 0 1,1 85,55 L 70,55 A 10,10 0 0,0 60,45 L 85,45" 
        stroke="currentColor" 
        strokeWidth="6.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      {/* Stylized 'O' (Speedometer) */}
      <circle 
        cx="140" 
        cy="40" 
        r="25" 
        stroke="currentColor" 
        strokeWidth="6.5" 
        strokeLinecap="round" 
      />
      {/* Speedometer Gauge Arc Ticks */}
      <path 
        d="M 125,25 L 129,29 M 140,15 L 140,21 M 155,25 L 151,29" 
        stroke="currentColor" 
        strokeWidth="3" 
        strokeLinecap="round" 
      />
      {/* Speedometer Needle */}
      <line 
        x1="140" 
        y1="40" 
        x2="158" 
        y2="22" 
        stroke={active ? "#22C55E" : "currentColor"} 
        strokeWidth="4.5" 
        strokeLinecap="round" 
        style={{ transition: "stroke 0.3s ease" }}
      />
      {/* Speedometer Center Pin */}
      <circle 
        cx="140" 
        cy="40" 
        r="4" 
        fill={active ? "#16A34A" : "currentColor"} 
        style={{ transition: "fill 0.3s ease" }}
      />
    </g>
    <text 
      x="178" 
      y="44" 
      className={`font-sans font-black text-sm tracking-wider ${active ? "fill-[#0D1117]" : "fill-[#94A3B8] group-hover:fill-[#0D1117]"} transition-colors duration-300`}
    >
      GAME ON
    </text>
    <text 
      x="178" 
      y="55" 
      className={`font-sans font-bold text-[8px] tracking-[0.2em] ${active ? "fill-[#16A34A]" : "fill-[#94A3B8] group-hover:fill-[#16A34A]"} transition-colors duration-300`}
    >
      SOLUTIONS
    </text>
  </svg>
);

// 2. SWASTHIK THANGA NAGAI MALIGAI LOGO (Swastika & Lotus Gold Emblem)
const SwasthikLogo = ({ active }: { active: boolean }) => (
  <svg viewBox="0 0 270 80" className="h-10 md:h-12 w-auto transition-all duration-300" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(15, 12) scale(0.6)">
      {/* Swastika at the very top center */}
      <path 
        d="M 35,5 L 45,5 M 40,5 L 40,15 M 40,15 L 40,25 M 40,25 L 30,25 M 30,15 L 30,5 M 40,15 L 45,15"
        stroke={active ? "#B58A3D" : "#94A3B8"} 
        strokeWidth="2.5" 
        strokeLinecap="round"
        className="transition-colors duration-300"
        transform="translate(5, -15)"
      />
      {/* Lotus petals */}
      <path 
        d="M 45,45 C 38,35 32,25 45,15 C 58,25 52,35 45,45 Z" 
        fill={active ? "url(#gold-grad-1)" : "#94A3B8"} 
        className="transition-colors duration-300"
      />
      <path 
        d="M 45,45 C 28,38 20,28 30,20 C 40,28 42,38 45,45 Z" 
        fill={active ? "url(#gold-grad-2)" : "#CBD5E1"} 
        className="transition-colors duration-300"
      />
      <path 
        d="M 45,45 C 62,38 70,28 60,20 C 50,28 48,38 45,45 Z" 
        fill={active ? "url(#gold-grad-2)" : "#CBD5E1"} 
        className="transition-colors duration-300"
      />
    </g>
    <defs>
      <linearGradient id="gold-grad-1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#DFBA73" />
        <stop offset="100%" stopColor="#A67C2F" />
      </linearGradient>
      <linearGradient id="gold-grad-2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE8B5" />
        <stop offset="100%" stopColor="#DFBA73" />
      </linearGradient>
    </defs>
    <text 
      x="68" 
      y="38" 
      style={{ fontFamily: "'Playfair Display', 'Didot', 'Georgia', serif" }}
      className={`text-[12px] font-extrabold tracking-wider ${active ? "fill-[#A67C2F]" : "fill-[#94A3B8] group-hover:fill-[#A67C2F]"} transition-colors duration-300`}
    >
      SWASTICK THANGA MALIGAI
    </text>
    <text 
      x="68" 
      y="50" 
      className={`font-sans font-semibold text-[7px] tracking-[0.25em] ${active ? "fill-[#0D1117]" : "fill-[#94A3B8] group-hover:fill-[#0D1117]"} transition-colors duration-300`}
    >
      GOLD • SILVER • DIAMOND
    </text>
  </svg>
);

// 3. AATAKALAM TURF LOGO (Shield/Sports Emblem)
const AatakalamLogo = ({ active }: { active: boolean }) => (
  <svg viewBox="0 0 250 80" className="h-10 md:h-12 w-auto transition-all duration-300" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(10, 10) scale(0.75)">
      {/* Outer shield boundary */}
      <circle 
        cx="40" 
        cy="40" 
        r="36" 
        fill={active ? "#16A34A" : "#CBD5E1"} 
        stroke={active ? "#22C55E" : "#94A3B8"} 
        strokeWidth="2"
        className="transition-all duration-300"
      />
      {/* Inner emblem backdrop */}
      <circle 
        cx="40" 
        cy="40" 
        r="30" 
        fill={active ? "#EAB308" : "#F3F4F6"} 
        className="transition-colors duration-300"
      />
      {/* Crossed cricket bats */}
      <path 
        d="M 22,58 L 58,22 M 58,58 L 22,22" 
        stroke={active ? "#78350F" : "#94A3B8"} 
        strokeWidth="3.5" 
        strokeLinecap="round"
        className="transition-colors duration-300"
      />
      {/* Central Trophy */}
      <path 
        d="M 33,28 L 47,28 L 47,38 C 47,45 42,48 40,48 C 38,48 33,45 33,38 Z M 37,48 L 43,48 L 43,53 L 37,53 Z M 32,53 L 48,53 L 48,56 L 32,56 Z" 
        fill={active ? "#1D4ED8" : "#64748B"} 
        stroke={active ? "#FACC15" : "#94A3B8"}
        strokeWidth="1"
        className="transition-all duration-300"
      />
      {/* Soccer ball on top */}
      <circle 
        cx="40" 
        cy="16" 
        r="9" 
        fill={active ? "#FFFFFF" : "#F9FAFB"} 
        stroke={active ? "#1D4ED8" : "#64748B"} 
        strokeWidth="1.5"
        className="transition-all duration-300"
      />
      {/* Soccer patterns */}
      <path 
        d="M 36,12 L 40,16 L 44,12 M 40,16 L 40,25 M 33,18 L 37,20 M 47,18 L 43,20" 
        stroke={active ? "#1D4ED8" : "#94A3B8"} 
        strokeWidth="1"
        className="transition-colors duration-300"
      />
    </g>
    <text 
      x="78" 
      y="38" 
      className={`font-sans font-black text-[13px] tracking-tight ${active ? "fill-[#15803D]" : "fill-[#94A3B8] group-hover:fill-[#15803D]"} transition-colors duration-300`}
    >
      AATTAKKALAM
    </text>
    <text 
      x="78" 
      y="50" 
      className={`font-sans font-bold text-[7px] tracking-[0.2em] ${active ? "fill-[#0D1117]" : "fill-[#94A3B8] group-hover:fill-[#0D1117]"} transition-colors duration-300`}
    >
      SPORTS TURF & RECREATION
    </text>
  </svg>
);

// 4. SITARA WOMEN BOUTIQUE LOGO (Luxury serif script + infinity path)
const SitaraLogo = ({ active }: { active: boolean }) => (
  <svg viewBox="0 0 240 80" className="h-10 md:h-12 w-auto transition-all duration-300" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Infinite Golden line behind */}
    <path 
      d="M 20,48 C 30,28 60,28 80,42 C 100,56 130,56 140,36" 
      stroke={active ? "#C5A880" : "#E2E8F0"} 
      strokeWidth="1.5" 
      strokeLinecap="round"
      className="transition-colors duration-300"
    />
    <text 
      x="30" 
      y="45" 
      style={{ fontFamily: "'Playfair Display', 'Didot', 'Georgia', serif" }}
      className={`text-[21px] font-extrabold tracking-wide ${active ? "fill-[#B58A3D]" : "fill-[#94A3B8] group-hover:fill-[#B58A3D]"} transition-colors duration-300`}
    >
      Sìtara
    </text>
    <text 
      x="30" 
      y="56" 
      className={`font-sans font-semibold text-[6px] tracking-[0.35em] ${active ? "fill-[#0D1117]" : "fill-[#94A3B8] group-hover:fill-[#0D1117]"} transition-colors duration-300`}
    >
      FOR THE STAR IN YOU
    </text>
  </svg>
);

// 5. AKT GROUPS LOGO (Orange Circle & Peacock Crest)
const AktLogo = ({ active }: { active: boolean }) => (
  <svg viewBox="0 0 240 80" className="h-10 md:h-12 w-auto transition-all duration-300" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Orange background circle */}
    <circle 
      cx="40" 
      cy="40" 
      r="25" 
      fill={active ? "url(#akt-orange-g)" : "#CBD5E1"} 
      className="transition-colors duration-300"
    />
    {/* Peacock neck silhouette */}
    <path 
      d="M 52,48 C 55,42 56,33 51,28 C 47,23 44,25 41,27 C 37,29 37,27 39,24 C 40,21 44,19 46,21 C 49,23 53,24 55,27 C 58,31 59,38 58,45 C 57,51 52,58 45,61 C 36,64 26,59 21,50 C 19,46 17,39 20,33 C 24,24 33,18 43,18" 
      stroke={active ? "#0D1117" : "#F3F4F6"} 
      strokeWidth="3.8" 
      strokeLinecap="round"
      className="transition-colors duration-300"
    />
    {/* Peacock feathers on head */}
    <path 
      d="M 50,22 C 49,19 50,16 52,15 M 52,22 C 52,18 54,16 55,16 M 54,23 C 55,20 57,19 58,19" 
      stroke={active ? "#0D1117" : "#F3F4F6"} 
      strokeWidth="1.2" 
      strokeLinecap="round"
      className="transition-colors duration-300"
    />
    <defs>
      <linearGradient id="akt-orange-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F97316" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
    </defs>
    <text 
      x="78" 
      y="38" 
      className={`font-sans font-black text-[15px] tracking-tighter ${active ? "fill-[#0D1117]" : "fill-[#94A3B8] group-hover:fill-[#0D1117]"} transition-colors duration-300`}
    >
      AKT GROUPS
    </text>
    <text 
      x="78" 
      y="50" 
      className={`font-sans font-bold text-[7px] tracking-[0.2em] ${active ? "fill-[#F97316]" : "fill-[#94A3B8] group-hover:fill-[#F97316]"} transition-colors duration-300`}
    >
      TEXTILES & DEFENCE ACADEMY
    </text>
  </svg>
);

/* ─── Client Case Data ───────────────────────────────────────── */
const PARTNERS = [
  {
    id: "game-on",
    name: "Game On Solutions",
    industry: "Turf Construction & Sports Infrastructure",
    description: "Provided end-to-end digital marketing, professional video production, advertising campaign management, content creation, social media marketing, and brand growth solutions for a leading turf construction company.",
    seoSummary: "Partnering as their premier Digital Marketing Agency, we deployed full-funnel Performance Marketing frameworks and high-impact Corporate Video Production. Our team managed strategic Advertising Agency campaigns, targeted Social Media Marketing, and content creation services to accelerate brand authority and customer acquisition.",
    tags: ["Digital Marketing Agency", "Performance Marketing", "Corporate Video Production", "Business Growth"],
    deliverables: [
      "Integrated Digital Marketing Agency Strategy",
      "Professional Video Production Services for brand visibility",
      "Paid Performance Marketing & lead acquisition pipelines",
      "Social Media Marketing & organic community building",
      "Advertising Agency campaigns for regional expansion"
    ],
    imagePath: "/client-logo/gameonsolutions.png",
    stats: { roi: "+280% ROI", growth: "3.5x Bookings", timeline: "12 Months" }
  },
  {
    id: "swasthik",
    name: "Swasthik Thanga Nagai Maligai",
    industry: "Jewelry Retail & Brand Marketing",
    description: "Delivered premium digital marketing services, commercial video production, social media content creation, advertising campaigns, and brand awareness strategies to strengthen online presence and customer engagement.",
    seoSummary: "Delivering bespoke Marketing Solutions for this heritage retail jewelry brand, our agency executed high-converting Brand Promotion campaigns and commercial-grade Video Production Services. Our content creation services and localized Social Media Marketing helped build online credibility and drive store visits.",
    tags: ["Marketing Solutions", "Brand Promotion", "Video Production Services", "Social Media Marketing"],
    deliverables: [
      "Premium Brand Promotion & luxury identity positioning",
      "High-production Video Production Services & TV commercials",
      "Hyper-targeted Advertising Agency campaigns during festive seasons",
      "Social Media Marketing & interactive customer outreach campaigns",
      "Creative Content Creation Services for online showcases"
    ],
    imagePath: "/client-logo/swasthik.png",
    stats: { roi: "+340% ROI", growth: "4.2x Store Visits", timeline: "8 Months" }
  },
  {
    id: "aatakalam",
    name: "Aatakalam Turf",
    industry: "Sports Turf & Recreation Facility",
    description: "Managed strategic digital marketing campaigns, social media growth, performance advertising, and online brand positioning to increase visibility and customer acquisition.",
    seoSummary: "Driving Business Growth Marketing for recreation facilities, we implemented data-backed Performance Marketing funnels. Our Digital Marketing Agency managed regional Social Media Marketing and localized Google Ads campaigns, increasing slot bookings and positioning the client as a premier sports hub.",
    tags: ["Digital Marketing Agency", "Performance Marketing", "Social Media Marketing", "Business Growth"],
    deliverables: [
      "Strategic digital campaigns promoting turf slots",
      "Performance Marketing focusing on customer conversion costs",
      "Social Media Marketing targeting sports clubs & local teams",
      "Aesthetic Content Creation Services highlighting peak gameplay",
      "Localized Marketing Solutions to dominate regional search intent"
    ],
    imagePath: "/client-logo/Aattakkalam.jpeg",
    stats: { roi: "+210% ROI", growth: "2.8x Slot Bookings", timeline: "6 Months" }
  },
  {
    id: "sitara",
    name: "Sitara Women Boutique",
    industry: "Fashion & Lifestyle Boutique",
    description: "Executed creative digital marketing strategies, fashion-focused video production, content creation, social media management, and customer engagement campaigns to elevate brand recognition.",
    seoSummary: "Crafting fashion storytelling through luxury Brand Promotion and lifestyle-centered Content Creation Services, we expanded this boutique's digital reach. Our Digital Marketing Agency drove highly aesthetic Social Media Marketing and commercial Video Production Services to engage style-conscious customers.",
    tags: ["Brand Promotion", "Content Creation Services", "Video Production Services", "Social Media Marketing"],
    deliverables: [
      "Aesthetic digital styling and Brand Promotion planning",
      "Fashion-focused Video Production Services (reels & lookbooks)",
      "Targeted Social Media Marketing emphasizing apparel catalog",
      "Premium Content Creation Services capturing craftsmanship",
      "Conversion-focused Advertising Agency campaigns to boost D2C orders"
    ],
    imagePath: "/client-logo/sitara.jpeg",
    stats: { roi: "+410% ROI", growth: "5.0x Order Volume", timeline: "14 Months" }
  },
  {
    id: "akt-groups",
    name: "AKT Groups",
    industry: "Textiles & Defence Academy Education",
    description: "Provided comprehensive digital marketing solutions, professional video production, advertising management, brand storytelling, social media campaigns, and growth marketing services for both educational and textile business verticals.",
    seoSummary: "Serving as their enterprise Digital Marketing Agency, we executed multi-faceted Business Growth Marketing across both textile retail and academy education branches. We developed custom Marketing Solutions, commercial Corporate Video Production, and robust lead collection campaigns.",
    tags: ["Marketing Solutions", "Corporate Video Production", "Digital Marketing Agency", "Business Growth"],
    deliverables: [
      "Enterprise-grade digital blueprints & Marketing Solutions",
      "Corporate Video Production Services for academic recruitment",
      "Multi-channel Advertising Agency campaigns for textiles retail",
      "Unified Brand Promotion and cross-vertical storytelling",
      "Social Media Marketing & lead nurturing funnels for recruitment"
    ],
    imagePath: "/client-logo/AKT-TEXTILES-LOGO-_1_.jpg.jpeg",
    stats: { roi: "+310% ROI", growth: "3.2x Lead Scale", timeline: "18 Months" }
  }
];

export function TrustedPartners() {
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, margin: "-60px" });

  const activePartner = PARTNERS[activeIdx];

  return (
    <section 
      ref={containerRef}
      className="py-24 bg-gradient-to-b from-brand-white to-brand-offwhite relative overflow-hidden"
      id="partners"
    >
      {/* Background Decor */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-mint/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-brand-mint-light/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title Block */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="section-label mb-4 block">Proven Authority</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#0D1117] tracking-tight mb-6">
            Our Trusted <span className="text-grad-accent">Partners.</span>
          </h2>
          <p className="text-base md:text-lg text-[#1F2937]/70 font-medium leading-relaxed">
            Trusted by businesses across construction, retail, sports infrastructure, fashion, education, and defense sectors through strategic digital marketing, creative content production, and growth-focused campaigns.
          </p>
        </motion.div>

        {/* Marquee Carousel Logo Slider (Left to Right) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full overflow-hidden py-4 mb-16"
          style={{
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)",
            maskImage: "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)"
          }}
        >
          {/* Logo Track (Repeated once for continuous loop - reversed direction) */}
          <div className="marquee-track-reverse gap-8 md:gap-12 items-center">
            
            {/* Set 1 */}
            {PARTNERS.map((partner, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={`marq1-${partner.id}`}
                  onClick={() => setActiveIdx(idx)}
                  className={`group relative flex items-center justify-center p-5 rounded-2xl border transition-all duration-300 shrink-0 w-[200px] h-[90px] md:w-[250px] md:h-[110px] cursor-pointer outline-none ${
                    isSelected 
                      ? "border-brand-accent/50 bg-white shadow-[0_12px_24px_-8px_rgba(34,197,94,0.15)] scale-[1.03]" 
                      : "border-[#E5E7EB]/50 bg-white/50 opacity-60 hover:opacity-100 hover:scale-[1.02] hover:border-[#16A34A]/20 hover:bg-white"
                  }`}
                  aria-label={`View ${partner.name} marketing details`}
                >
                  <div className="relative w-full h-full flex items-center justify-center">
                    <img 
                      src={partner.imagePath} 
                      alt={partner.name} 
                      className="max-h-full max-w-full object-contain transition-all duration-300"
                    />
                  </div>
                  {isSelected && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1.5 bg-brand-primary rounded-full" />
                  )}
                </button>
              );
            })}

            {/* Set 2 (Duplicate for Loop) */}
            {PARTNERS.map((partner, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={`marq2-${partner.id}`}
                  onClick={() => setActiveIdx(idx)}
                  className={`group relative flex items-center justify-center p-5 rounded-2xl border transition-all duration-300 shrink-0 w-[200px] h-[90px] md:w-[250px] md:h-[110px] cursor-pointer outline-none ${
                    isSelected 
                      ? "border-brand-accent/50 bg-white shadow-[0_12px_24px_-8px_rgba(34,197,94,0.15)] scale-[1.03]" 
                      : "border-[#E5E7EB]/50 bg-white/50 opacity-60 hover:opacity-100 hover:scale-[1.02] hover:border-[#16A34A]/20 hover:bg-white"
                  }`}
                  aria-label={`View ${partner.name} marketing details`}
                >
                  <div className="relative w-full h-full flex items-center justify-center">
                    <img 
                      src={partner.imagePath} 
                      alt={partner.name} 
                      className="max-h-full max-w-full object-contain transition-all duration-300"
                    />
                  </div>
                  {isSelected && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1.5 bg-brand-primary rounded-full" />
                  )}
                </button>
              );
            })}

          </div>
        </motion.div>

        {/* Case Spotlight Details Panel (Apple-level glassmorphism card) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto"
        >
          <div className="glass p-8 md:p-12 bg-white/80 backdrop-blur-xl border border-[#E5E7EB]/60 hover:border-brand-accent/20 transition-all duration-500 shadow-2xl rounded-3xl relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePartner.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10"
              >
                {/* Left Side: Overview & SEO Paragraph */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  {/* Client Logo at the top */}
                  <div className="flex justify-start">
                    <div className="h-16 w-48 relative bg-white border border-[#E5E7EB]/50 p-3 rounded-2xl shadow-sm flex items-center justify-center">
                      <img 
                        src={activePartner.imagePath} 
                        alt={activePartner.name} 
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span className="tag">{activePartner.industry}</span>
                  </div>

                  <h3 className="text-3xl font-black text-[#0D1117] flex items-center gap-3 tracking-tight">
                    {activePartner.name}
                    <ArrowUpRight className="text-brand-primary w-6 h-6 animate-pulse" />
                  </h3>

                  <p className="text-sm md:text-base text-[#1F2937]/60 leading-relaxed font-medium">
                    {activePartner.description}
                  </p>

                  <div className="p-5 rounded-2xl bg-brand-mint-light/40 border border-brand-accent/15">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-primary mb-2 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4" /> Strategic Impact & SEO Blueprint
                    </h4>
                    <p className="text-sm text-[#0D1117]/85 font-medium leading-relaxed">
                      {activePartner.seoSummary}
                    </p>
                  </div>

                  {/* Targeted Keywords Pill Tags */}
                  <div className="mt-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1F2937]/40 block mb-2">Target Optimizations</span>
                    <div className="flex flex-wrap gap-1.5">
                      {activePartner.tags.map(tag => (
                        <span key={tag} className="text-[10.5px] font-bold px-2.5 py-1 rounded-md bg-[#F5F7F9] text-[#1F2937]/70 border border-[#E5E7EB]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Side: Key Deliverables & Metric Badges */}
                <div className="lg:col-span-5 flex flex-col gap-8 lg:border-l lg:border-[#F5F7F9] lg:pl-8">
                  
                  {/* Performance Indicators */}
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1F2937]/40 block mb-4">Growth Metrics</span>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-white border border-[#E5E7EB]/50 p-4 rounded-xl shadow-sm text-center">
                        <div className="text-xs text-[#1F2937]/50 font-semibold mb-1">Delivered</div>
                        <div className="text-base md:text-lg font-black text-brand-primary">{activePartner.stats.roi}</div>
                      </div>
                      <div className="bg-white border border-[#E5E7EB]/50 p-4 rounded-xl shadow-sm text-center">
                        <div className="text-xs text-[#1F2937]/50 font-semibold mb-1">Traffic</div>
                        <div className="text-base md:text-lg font-black text-[#0D1117]">{activePartner.stats.growth}</div>
                      </div>
                      <div className="bg-white border border-[#E5E7EB]/50 p-4 rounded-xl shadow-sm text-center">
                        <div className="text-xs text-[#1F2937]/50 font-semibold mb-1">Timeline</div>
                        <div className="text-base md:text-[13px] font-black text-[#1F2937]/80">{activePartner.stats.timeline}</div>
                      </div>
                    </div>
                  </div>

                  {/* Core Deliverables List (Services We Provide) */}
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1F2937]/40 block mb-3">Core Deliverables</span>
                    <ul className="space-y-3">
                      {activePartner.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-xs md:text-sm text-[#0D1117]/80 font-medium">
                          <CheckCircle2 className="text-brand-primary w-4.5 h-4.5 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
