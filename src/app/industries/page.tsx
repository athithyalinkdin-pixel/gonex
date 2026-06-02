"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";
import Link from "next/link";
import { ArrowRight, Building2, Heart, ShoppingCart, Globe, Briefcase, Coffee } from "lucide-react";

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

const industries = [
  { icon: Building2, title: "Real Estate", desc: "Lead qualification engines and 3D virtual tour automation.", result: "-42% CAC" },
  { icon: Heart, title: "Healthcare", desc: "Patient acquisition silos and autonomous appointment scheduling.", result: "+120% Leads" },
  { icon: ShoppingCart, title: "E-Commerce", desc: "GEO frameworks and programmatic product description engines.", result: "3.8× ROAS" },
  { icon: Globe, title: "SaaS", desc: "Cross-border acquisition and technical content automation.", result: "99% Retention" },
  { icon: Briefcase, title: "Legal & Finance", desc: "High-intent lead generation and secure data ingestion nodes.", result: "+85% Efficiency" },
  { icon: Coffee, title: "Hospitality", desc: "Direct booking funnels and automated concierge messaging.", result: "+40% Direct Sales" },
];

export default function Industries() {
  return (
    <div className="bg-brand-white">
      <ParallaxVideoSection src="/video/vidmp_.mp4" opacity={0.3} heightVh={65} overlayClass="overlay-light" className="flex items-center">
        <div className="container mx-auto px-6 md:px-12 py-24 md:py-32 text-center">
          <Reveal>
            <p className="section-label mb-6 justify-center flex">Vertical Expertise</p>
            <h1 className="text-6xl md:text-8xl font-black text-[#0D1117] leading-[0.95] mx-auto text-center">
              Industry<br />
              <span className="text-grad-accent">Specialists.</span>
            </h1>
          </Reveal>
        </div>
      </ParallaxVideoSection>

      <section className="py-24 bg-brand-white relative">
        <div className="absolute inset-0 grid-texture opacity-15" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, i) => (
              <Reveal key={ind.title} delay={i * 0.08}>
                <div className="glass glow-accent-hover rounded-3xl p-10 flex flex-col gap-6 h-full border-dim group">
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 rounded-2xl bg-brand-accent/10 flex items-center justify-center border border-brand-accent/20 group-hover:bg-brand-accent/20 transition-all">
                      <ind.icon className="text-brand-accent w-7 h-7" />
                    </div>
                    <span className="tag text-[0.6rem]">{ind.result}</span>
                  </div>
                  <h3 className="text-2xl font-black text-[#0D1117]">{ind.title}</h3>
                  <p className="text-[#0D1117]/40 text-sm leading-relaxed flex-1">
                    {ind.desc}
                  </p>
                  <Link href="/book-consultation" className="flex items-center gap-2 text-brand-accent text-xs font-bold uppercase tracking-[0.2em] group-hover:gap-3 transition-all mt-4">
                    View Protocol <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
