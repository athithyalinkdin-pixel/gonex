"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";
import { ArrowRight } from "lucide-react";

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

const FILTERS = ["All", "Retail", "SaaS", "Enterprise"];
const cases = [
  { industry: "SaaS",       title: "Global CRM Automation",    result: "+40%", metric: "Lead Increase",    color: "from-brand-accent/15" },
  { industry: "Retail",     title: "E-Commerce SEO Scale",     result: "3.8×", metric: "ROAS Achieved",   color: "from-blue-500/15" },
  { industry: "Enterprise", title: "Automated Lead Pipeline", result: "-42%", metric: "CAC Reduction",   color: "from-purple-500/15" },
  { industry: "SaaS",       title: "WhatsApp CRM Integration", result: "89%",  metric: "Response Rate",   color: "from-brand-accent/15" },
  { industry: "Retail",     title: "Programmatic SEO Silo",    result: "+180%", metric: "Organic Traffic", color: "from-orange-500/15" },
  { industry: "Enterprise", title: "LLM Knowledge Deployment", result: "99%",  metric: "Query Accuracy",  color: "from-pink-500/15" },
];

export default function CaseStudies() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? cases : cases.filter((c) => c.industry === active);

  return (
    <div className="bg-brand-white">
      <ParallaxVideoSection src="/video/video (18).mp4" opacity={0.30} heightVh={65} overlayClass="overlay-light" className="flex items-center">
        <div className="container mx-auto px-6 md:px-12 py-24 md:py-32 text-center">
          <Reveal>
            <p className="section-label mb-6 justify-center flex">The Proof Vault</p>
            <h1 className="text-6xl md:text-8xl font-black text-[#0D1117] leading-[0.95] mx-auto text-center">
              Results That<br />
              <span className="text-grad-accent">Speak Data.</span>
            </h1>
          </Reveal>
        </div>
      </ParallaxVideoSection>

      <section className="py-20 bg-brand-white relative">
        <div className="absolute inset-0 grid-texture opacity-15" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          {/* Filter */}
          <div className="flex flex-wrap gap-3 mb-16">
            {FILTERS.map((f) => (
              <button key={f}
                onClick={() => setActive(f)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  active === f
                    ? "bg-brand-accent text-[#0D1117]"
                    : "glass border-dim text-[#0D1117]/30 hover:text-brand-accent hover:border-brand-accent/30"
                }`}
              >{f}</button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className={`glass glow-accent-hover rounded-3xl p-10 flex flex-col gap-4 bg-gradient-to-br ${c.color} to-transparent group relative overflow-hidden`}>
                  <div className="absolute top-5 right-5 tag">{c.industry}</div>
                  <div className="text-6xl font-black text-grad-accent mt-6">{c.result}</div>
                  <p className="text-[#0D1117]/50 text-xs font-bold uppercase tracking-widest">{c.metric}</p>
                  <h3 className="text-xl font-black text-[#0D1117]">{c.title}</h3>
                  <div className="mt-auto flex items-center gap-2 text-[#0D1117]/30 text-xs font-semibold group-hover:text-brand-accent transition-colors">
                    View Case Study <ArrowRight size={12} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
