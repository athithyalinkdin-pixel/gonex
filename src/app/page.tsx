"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  AnimatePresence,
} from "framer-motion";
import { 
  ArrowRight, BarChart2, Bot, Workflow, Zap, Globe, Shield, 
  CheckCircle2, Star, Users, TrendingUp, Maximize2, X
} from "lucide-react";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";
import { TrustedPartners } from "@/components/ui/trusted-partners";

/* ─── Fade-up reveal helper ─────────────────────────────────── */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HOME PAGE - WHITE DOMINANT REDESIGN
═══════════════════════════════════════════════════════════════ */
const POSTERS = [
  { src: "/posters/Post - 1.jpg", title: "Brand Identity Concept", category: "Social Media Design" },
  { src: "/posters/Post - 1 (1).jpg", title: "Campaign Launch Poster", category: "Advertising Design" },
  { src: "/posters/Post - 2.jpg", title: "Service Feature Highlight", category: "Product Marketing" },
  { src: "/posters/Post - 3.jpg", title: "Performance Drive", category: "Conversion Creative" }
];

export default function Home() {
  const [activePoster, setActivePoster] = useState<string | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY     = useSpring(useTransform(heroScroll, [0, 1], [0, -100]), { stiffness: 60, damping: 20 });
  const heroOpac  = useTransform(heroScroll, [0, 0.6], [1, 0]);

  return (
    <div className="bg-brand-white text-brand-dark selection:bg-brand-mint selection:text-brand-dark">

      {/* 1. PREMIUM HERO SECTION */}
      <div ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-brand-white pt-24 pb-20">
        {/* Soft Background Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-brand-mint-light),_transparent_50%)]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-mint/30 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-6 md:px-12 relative z-10 pt-16">
          <motion.div style={{ y: heroY, opacity: heroOpac }} className="mx-auto max-w-5xl text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-mint-light border border-brand-accent/20 text-brand-primary text-sm font-semibold mb-8 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
                Next-Gen Growth Architecture
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="text-5xl md:text-7xl xl:text-[5.5rem] font-extrabold tracking-tight leading-[1.05] mb-8 text-[#0D1117]">
                Smart Ideas.<br />
                <span className="text-grad-accent">Measurable Growth.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg md:text-xl text-[#1F2937]/70 max-w-2xl mx-auto leading-relaxed mb-10 font-medium">
                A future-ready digital marketing partner for brands that want to scale, excel and lead. We combine human creativity with marketing speed with AI to engineer exponential growth.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/services" className="btn-primary text-base py-4 px-8">
                  Explore Services <ArrowRight size={16} />
                </Link>
                <Link href="/case-studies" className="btn-ghost text-base py-4 px-8">
                  View Our Work
                </Link>
              </div>
            </Reveal>
          </motion.div>
        </div>

        {/* Abstract 3D/Floating Elements Illusion */}
        <Reveal delay={0.5} className="absolute bottom-0 left-0 w-full overflow-hidden flex justify-center pointer-events-none">
          <div className="w-[80%] h-40 bg-gradient-to-t from-brand-white to-transparent absolute bottom-0 z-10" />
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-[600px] h-32 rounded-t-[100px] bg-brand-mint-light/50 border-t border-x border-brand-accent/10 shadow-[0_-20px_40px_rgba(34,197,94,0.05)]" 
          />
        </Reveal>
      </div>

      {/* Stats Strip */}
      <div className="relative z-10 bg-brand-white py-16 border-b border-[#F5F7F9]">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            { v: "342%", l: "Avg ROI Delivered" },
            { v: "40+", l: "Enterprise Clients" },
            { v: "$2M+", l: "Ad Spend Managed" },
            { v: "99%", l: "Client Retention" }
          ].map((stat, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="flex flex-col gap-2 border-l-2 border-brand-mint pl-6">
                <span className="text-4xl md:text-5xl font-black text-[#0D1117]">{stat.v}</span>
                <span className="text-sm text-[#1F2937]/60 font-semibold">{stat.l}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* TRUSTED PARTNERS SECTION */}
      <TrustedPartners />

      {/* 2. SERVICES GRID */}
      <div className="py-32 bg-brand-offwhite relative">
        <div className="container mx-auto px-6 md:px-12">
          <Reveal className="mb-20 text-center">
            <span className="section-label mb-4 block">What We Build</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#0D1117]">
              Architectural <span className="text-grad-accent">Solutions.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: BarChart2, title: "Performance Marketing", body: "Multi-channel acquisition systems optimized in real-time by predictive ML models to lower CAC up to 42%." },
              { icon: Bot, title: "Omnichannel Automation", body: "Deploy automated workflows handling leads, CRM syncing, and customer follow-up 24/7 with speed and accuracy." },
              { icon: Workflow, title: "Hyperlocal SEO Silos", body: "GEO frameworks and programmatic content engines dominating search intent." },
              { icon: Globe, title: "n8n Workflow Automation", body: "Visual node-based pipelines connecting your CRM, WhatsApp, and payment stacks into one system." },
              { icon: Shield, title: "Full-Stack Development", body: "Production-grade web infrastructure built for speed, scale, and seamless integration." },
              { icon: Zap, title: "Brand & Creative", body: "Visual identities and motion design systems that position your brand as a premium market authority." },
            ].map((srv, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="glass p-8 flex flex-col gap-5 h-full group hover:border-brand-accent/30 bg-white">
                  <div className="w-12 h-12 rounded-xl bg-brand-mint-light flex items-center justify-center text-brand-primary group-hover:scale-110 transition-transform duration-300">
                    <srv.icon size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-bold text-[#0D1117]">{srv.title}</h3>
                  <p className="text-sm text-[#1F2937]/70 leading-relaxed mb-4">{srv.body}</p>
                  <div className="mt-auto flex items-center gap-2 text-brand-primary text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore <ArrowRight size={14} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* 3. MARKETING AUTOMATION SHOWCASE */}
      <div className="py-32 bg-brand-white relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-full h-[500px] -translate-y-1/2 bg-brand-mint-light/40 skew-y-3 pointer-events-none" />
        
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <Reveal>
            <span className="section-label mb-6 block">Automated Operations</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#0D1117] mb-6">
              Systems That <span className="text-grad-accent">Never Sleep.</span>
            </h2>
            <p className="text-[#1F2937]/70 leading-relaxed mb-8 max-w-md text-lg">
              From n8n workflows to WhatsApp CRM automation and lead routing systems — your entire acquisition pipeline runs on smart infrastructure designed to scale infinitely.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "Zero-latency response times",
                "24/7 intelligent lead routing",
                "Automated CRM data enrichment"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[#0D1117] font-medium">
                  <CheckCircle2 className="text-brand-primary w-5 h-5" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/ai-solutions" className="btn-primary">
              Explore Automation <ArrowRight size={16} />
            </Link>
          </Reveal>

          <Reveal delay={0.2} className="relative">
            <div className="glass p-8 bg-white/80 backdrop-blur-xl relative z-10">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-[#F5F7F9]">
                <div>
                  <h4 className="font-bold text-[#0D1117]">Workflow Engine</h4>
                  <p className="text-xs text-[#1F2937]/50">Live Execution Status</p>
                </div>
                <div className="flex items-center gap-2 bg-brand-mint px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
                  <span className="text-xs font-bold text-brand-primary">Active</span>
                </div>
              </div>
              
              <div className="space-y-6">
                {[
                  { label: "n8n Webhook Triggers", pct: 100 },
                  { label: "CRM Sync Accuracy", pct: 98 },
                  { label: "Voice Agent Availability", pct: 99.9 },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col gap-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#1F2937] font-medium">{item.label}</span>
                      <span className="text-brand-primary font-bold">{item.pct}%</span>
                    </div>
                    <div className="h-2 bg-[#F5F7F9] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-brand-primary to-brand-accent rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: i * 0.15 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Abstract floating decor */}
            <motion.div 
              animate={{ y: [-15, 15, -15] }} 
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-8 -bottom-8 w-32 h-32 bg-brand-mint rounded-2xl -z-10 shadow-lg border border-brand-accent/10" 
            />
          </Reveal>
        </div>
      </div>

      {/* 4. PERFORMANCE ANALYTICS DASHBOARD PREVIEW */}
      <div className="py-32 bg-brand-offwhite">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <Reveal>
              <span className="section-label mb-4 block">Data-Driven Excellence</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#0D1117] mb-6">
                See Your Growth in <span className="text-grad-accent">Real-Time.</span>
              </h2>
              <p className="text-[#1F2937]/70 text-lg">
                We don't just run campaigns; we build transparent performance ecosystems where every metric is tracked, visualized, and optimized.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="max-w-5xl mx-auto glass p-2 md:p-4 bg-white shadow-2xl overflow-hidden rounded-3xl">
              <div className="bg-[#F5F7F9] rounded-2xl p-6 md:p-10 border border-[#E5E7EB]">
                {/* Mockup Header */}
                <div className="flex justify-between items-center mb-10 pb-6 border-b border-[#E5E7EB]">
                  <div>
                    <h3 className="font-bold text-xl text-[#0D1117]">Revenue Growth</h3>
                    <p className="text-sm text-[#1F2937]/60">Last 30 Days vs Previous Period</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-black text-[#0D1117]">$142,500</div>
                    <div className="text-sm text-brand-primary font-bold flex items-center justify-end gap-1">
                      <TrendingUp size={14} /> +42.5%
                    </div>
                  </div>
                </div>
                
                {/* Mockup Chart Area */}
                <div className="relative h-64 w-full flex items-end gap-2 md:gap-4 justify-between pt-10">
                  {/* Grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between border-b border-[#E5E7EB] pb-8">
                    {[1,2,3,4].map(i => <div key={i} className="w-full h-px bg-[#E5E7EB]/50" />)}
                  </div>
                  
                  {/* Bars */}
                  {[40, 55, 45, 70, 65, 85, 100].map((h, i) => (
                    <div key={i} className="relative z-10 w-full flex flex-col items-center gap-4 group">
                      <motion.div 
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className="w-full bg-brand-mint-light border border-brand-accent/20 rounded-t-lg group-hover:bg-brand-mint transition-colors relative"
                      >
                        <div className="absolute top-0 inset-x-0 h-1 bg-brand-primary rounded-t-lg" />
                      </motion.div>
                      <span className="text-xs text-[#1F2937]/40 font-semibold">W{i+1}</span>
                    </div>
                  ))}
                  
                  {/* Overlay SVG Line Graph representing "Growth Projection" */}
                  <svg className="absolute inset-0 h-[calc(100%-2rem)] w-full overflow-visible z-20 pointer-events-none" preserveAspectRatio="none">
                    <motion.path 
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                      d="M0,200 Q100,180 200,150 T400,100 T600,60 T800,20" 
                      fill="none" 
                      stroke="#22C55E" 
                      strokeWidth="4" 
                      strokeLinecap="round"
                      style={{ filter: 'drop-shadow(0px 8px 12px rgba(34,197,94,0.3))' }}
                    />
                  </svg>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* 5. CASE STUDIES SECTION */}
      <div className="py-32 bg-brand-white">
        <div className="container mx-auto px-6 md:px-12">
          <Reveal className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="section-label mb-4 block">Proven Results</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#0D1117]">
                The <span className="text-grad-accent">Proof Vault.</span>
              </h2>
            </div>
            <Link href="/case-studies" className="btn-ghost">
              View All Cases <ArrowRight size={16} />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { client: "FinTech Scaleup", metric: "+140%", desc: "Increase in MQLs via programmatic SEO and LinkedIn automation.", tags: ["SEO", "Automation"] },
              { client: "D2C E-commerce", metric: "4.2x", desc: "ROAS achieved using advanced marketing analytics and creative speed.", tags: ["Ads", "Creative Testing"] }
            ].map((caseItem, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="glass p-10 bg-white h-full group hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] transition-all">
                  <div className="flex gap-2 mb-8">
                    {caseItem.tags.map(tag => (
                      <span key={tag} className="text-xs font-bold px-3 py-1 rounded-full bg-[#F5F7F9] text-[#1F2937]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="text-6xl font-black text-brand-primary mb-4 tracking-tighter">
                    {caseItem.metric}
                  </div>
                  <h4 className="text-2xl font-bold text-[#0D1117] mb-3">{caseItem.client}</h4>
                  <p className="text-[#1F2937]/70 text-lg mb-8">{caseItem.desc}</p>
                  <div className="inline-flex items-center gap-2 text-[#0D1117] font-semibold group-hover:text-brand-primary transition-colors">
                    Read Case Study <ArrowRight size={16} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* 6. TESTIMONIALS */}
      <div className="py-32 bg-brand-offwhite">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <Reveal className="mb-16">
            <span className="section-label mb-4 block">Client Voices</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#0D1117]">
              Loved By <span className="text-grad-accent">Industry Leaders.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { quote: "GoNex completely rebuilt our lead engine. We went from manual SDR outreach to a fully autonomous pipeline in 4 weeks.", author: "Sarah J.", role: "VP Marketing, TechFlow" },
              { quote: "Their data-driven approach to SEO is unmatched. They don't just guess; they engineer intent models that actually rank and convert.", author: "Michael R.", role: "Founder, ScaleHealth" },
              { quote: "The most technical marketing agency we've ever worked with. The ROI on their n8n WhatsApp automation paid for itself in days.", author: "David L.", role: "Director, EcomX" }
            ].map((testi, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="glass p-8 bg-white text-left flex flex-col h-full">
                  <div className="flex gap-1 mb-6 text-brand-primary">
                    {[1,2,3,4,5].map(star => <Star key={star} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-[#1F2937]/80 text-lg mb-8 italic flex-grow">"{testi.quote}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-mint flex items-center justify-center text-brand-primary font-bold">
                      {testi.author.charAt(0)}
                    </div>
                    <div>
                      <h5 className="font-bold text-[#0D1117] text-sm">{testi.author}</h5>
                      <p className="text-xs text-[#1F2937]/60">{testi.role}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* 6.5. CREATIVE SERVICE POSTERS SHOWCASE */}
      <div className="py-32 bg-brand-white relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <Reveal>
              <span className="section-label mb-4 block">Visual Artistry</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#0D1117] mb-6">
                Creative <span className="text-grad-accent">Posters Vault.</span>
              </h2>
              <p className="text-[#1F2937]/70 text-lg">
                High-converting, professional marketing and service posters designed entirely by our in-house creative team to accelerate brand authority and engagement.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {POSTERS.map((poster, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div 
                  className="group relative cursor-pointer overflow-hidden rounded-3xl border border-[#E5E7EB]/50 bg-[#0D1117] shadow-lg aspect-[3/4]"
                  onClick={() => setActivePoster(poster.src)}
                >
                  <img 
                    src={poster.src} 
                    alt={poster.title} 
                    className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                  
                  {/* Hover Overlay Details */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end text-white z-10">
                    <span className="text-xs font-bold text-brand-primary uppercase tracking-widest mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                      {poster.category}
                    </span>
                    <h4 className="text-lg font-black leading-tight mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {poster.title}
                    </h4>
                    <div className="flex items-center gap-1 text-xs text-[#F5F7F9]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      <Maximize2 size={12} className="text-brand-primary" /> Click to expand
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activePoster && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
              onClick={() => setActivePoster(null)}
            >
              <button 
                onClick={() => setActivePoster(null)}
                className="absolute top-6 right-6 text-white hover:text-brand-primary transition-colors z-50 p-2 rounded-full bg-white/10"
              >
                <X size={24} />
              </button>
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <img 
                  src={activePoster} 
                  alt="Expanded poster view" 
                  className="max-w-full max-h-[85vh] object-contain rounded-2xl"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 7. TEAM / AGENCY SHOWCASE */}
      <div className="py-32 bg-brand-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <Reveal className="flex-1">
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-brand-mint rounded-3xl rotate-3 scale-105 transition-transform hover:rotate-6"></div>
                <div className="absolute inset-0 bg-white border border-[#E5E7EB] rounded-3xl p-8 flex flex-col justify-center items-center text-center shadow-xl">
                  <Users className="w-16 h-16 text-brand-primary mb-6" />
                  <h3 className="text-2xl font-bold text-[#0D1117] mb-4">Engineers First, Marketers Second.</h3>
                  <p className="text-[#1F2937]/70">Our core team comprises biomedical engineers, data scientists, and full-stack developers applying rigorous analytical models to digital growth.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2} className="flex-1">
              <span className="section-label mb-4 block">Who We Are</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#0D1117] mb-6">
                The Lab <span className="text-grad-accent">Architects.</span>
              </h2>
              <p className="text-[#1F2937]/70 text-lg mb-8 leading-relaxed">
                We bridge the gap between heavy technical infrastructure and high-converting creative strategy. We believe that modern marketing is a math equation, and we have the formulas to solve it.
              </p>
              <Link href="/about" className="inline-flex items-center gap-2 text-brand-primary font-bold hover:underline">
                Meet the Leadership Team <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>

      {/* 8. PRICING CARDS */}
      <div className="py-32 bg-brand-offwhite">
        <div className="container mx-auto px-6 md:px-12">
          <Reveal className="mb-16 text-center">
            <span className="section-label mb-4 block">Transparent Growth</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#0D1117]">
              Simple <span className="text-grad-accent">Pricing.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Growth Catalyst", price: "$2,500", desc: "For startups ready to build their foundational growth engine.", features: ["SEO Silo Setup", "Basic Lead Gen Funnel", "Monthly Reporting"] },
              { name: "Autonomous Lab", price: "$5,000", desc: "For scaling brands needing automated pipelines.", features: ["n8n Workflow Setup", "AI Agent Integration", "Advanced Paid Media", "Real-time Dashboard"], popular: true },
              { name: "Enterprise Custom", price: "Custom", desc: "Dedicated architecture for complex infrastructures.", features: ["Custom LLM Training", "Full Stack Development", "Dedicated Growth Lead", "24/7 SLA"] }
            ].map((tier, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className={`glass p-8 bg-white flex flex-col h-full relative ${tier.popular ? 'ring-2 ring-brand-primary shadow-xl scale-105 z-10' : ''}`}>
                  {tier.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">Most Popular</div>}
                  <h3 className="text-xl font-bold text-[#0D1117] mb-2">{tier.name}</h3>
                  <div className="text-3xl font-black text-brand-primary mb-4">{tier.price}<span className="text-sm text-[#1F2937]/50 font-normal">/mo</span></div>
                  <p className="text-sm text-[#1F2937]/70 mb-8 pb-8 border-b border-[#F5F7F9]">{tier.desc}</p>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {tier.features.map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm text-[#0D1117]">
                        <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button className={tier.popular ? "btn-primary w-full" : "btn-ghost w-full"}>
                    Get Started
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* 9. CTA FOOTER SECTION */}
      <div className="py-32 bg-[#0D1117] relative overflow-hidden text-center">
        {/* Dark theme specifically for the final CTA to provide high contrast closure */}
        <div className="absolute inset-0 grid-texture opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-primary/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <Reveal>
            <span className="section-label text-brand-mint mb-6 block">Ready to Evolve</span>
            <h2 className="text-5xl md:text-7xl font-black text-white mb-8">
              Let&apos;s Build <br />
              <span className="text-grad-accent">Together.</span>
            </h2>
            <p className="text-[#F5F7F9]/70 text-xl mb-12 max-w-xl mx-auto">
              Book a free 30-minute strategy call with our lead architects to map your growth trajectory.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book-consultation" className="btn-primary text-base px-8 py-5 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                Book Strategy Call <ArrowRight size={16} />
              </Link>
              <Link href="/free-ai-audit" className="inline-flex items-center justify-center gap-2 px-8 py-5 rounded-full border border-white/20 text-white font-semibold hover:bg-white/5 transition-colors">
                Free Growth Audit
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

    </div>
  );
}
