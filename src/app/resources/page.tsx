"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";
import { FileText, Download, PlayCircle, BookOpen, ArrowRight } from "lucide-react";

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

const resources = [
  { type: "Whitepaper", title: "GEO Deployment Framework v1.0", size: "4.2 MB", icon: FileText },
  { type: "Technical Guide", title: "n8n Workflow Security Protocols", size: "2.8 MB", icon: BookOpen },
  { type: "Case Study", title: "Real Estate Acquisition Silos", size: "1.5 MB", icon: Download },
  { type: "Video Tutorial", title: "Configuring AI Agent Nodes", size: "128 MB", icon: PlayCircle },
];

export default function Resources() {
  return (
    <div className="bg-brand-white">
      <ParallaxVideoSection src="/video/video (21).mp4" opacity={0.3} heightVh={60} overlayClass="overlay-light" className="flex items-center">
        <div className="container mx-auto px-6 md:px-12 py-24 md:py-32 text-center">
          <Reveal>
            <p className="section-label mb-6 justify-center flex">Knowledge Base</p>
            <h1 className="text-6xl md:text-8xl font-black text-[#0D1117] leading-[0.95] mx-auto text-center">
              System<br />
              <span className="text-grad-accent">Resources.</span>
            </h1>
          </Reveal>
        </div>
      </ParallaxVideoSection>

      <section className="py-24 bg-brand-white relative">
        <div className="absolute inset-0 grid-texture opacity-15" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resources.map((res, i) => (
              <Reveal key={res.title} delay={i * 0.1}>
                <div className="glass glow-accent-hover rounded-3xl p-8 flex items-center gap-8 border-dim group ">
                  <div className="w-16 h-16 rounded-2xl bg-brand-accent/10 flex items-center justify-center border border-brand-accent/20 group-hover:bg-brand-accent group-hover:text-[#0D1117] transition-all">
                    <res.icon size={28} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 text-[0.6rem] font-bold text-[#0D1117]/30 uppercase tracking-widest mb-1">
                      <span>{res.type}</span>
                      <span className="opacity-40">/</span>
                      <span>{res.size}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0D1117] group-hover:text-brand-accent transition-colors">{res.title}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-brand-offwhite/10 flex items-center justify-center group-hover:border-brand-accent transition-all">
                    <Download size={18} className="text-[#0D1117]/40 group-hover:text-brand-accent" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          
          <Reveal delay={0.4} className="mt-24 text-center glass p-12 rounded-[3rem] border-dim max-w-2xl mx-auto">
            <h3 className="text-2xl font-black text-[#0D1117] mb-4">Subscribe to Protocol Updates</h3>
            <p className="text-[#0D1117]/40 text-sm mb-8 leading-relaxed">Receive high-level architectural updates and new resource releases directly to your domain.</p>
            <div className="flex gap-3">
              <input type="email" placeholder="alex@company.com" className="flex-1 bg-brand-offwhite/5 border border-brand-accent/15 rounded-xl px-6 py-4 text-[#0D1117] placeholder:text-[#0D1117]/25 focus:outline-none focus:border-brand-accent/50 transition-colors" />
              <button className="btn-primary py-4 px-8">Subscribe</button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
