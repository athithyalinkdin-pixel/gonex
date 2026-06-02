"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";
import Link from "next/link";
import { ArrowRight, Briefcase, Zap, Star } from "lucide-react";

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

const roles = [
  { title: "Marketing Automation Architect", type: "Full-Time", location: "Remote / Dubai", team: "Engineering" },
  { title: "Growth Systems Lead", type: "Full-Time", location: "Remote", team: "Marketing" },
  { title: "Marketing Analytics Specialist", type: "Contract", location: "Remote", team: "Research" },
  { title: "Technical Creative Director", type: "Full-Time", location: "London / Hybrid", team: "Design" }
];

export default function Careers() {
  return (
    <div className="bg-brand-white">
      <ParallaxVideoSection src="/video/video (20).mp4" opacity={0.35} heightVh={70} overlayClass="overlay-light" className="flex items-center">
        <div className="container mx-auto px-6 md:px-12 py-24 md:py-32 text-center">
          <Reveal>
            <p className="section-label mb-6 justify-center flex">Human Intelligence</p>
            <h1 className="text-6xl md:text-8xl font-black text-[#0D1117] leading-[0.95] mx-auto text-center">
              Architect the<br />
              <span className="text-grad-accent">Future.</span>
            </h1>
          </Reveal>
        </div>
      </ParallaxVideoSection>

      <section className="py-24 bg-brand-white relative">
        <div className="absolute inset-0 grid-texture opacity-15" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
            <Reveal>
              <h2 className="text-4xl font-black text-[#0D1117] mb-8">Why Join the <span className="text-grad-accent">Labs?</span></h2>
              <p className="text-lg text-[#0D1117]/50 leading-relaxed mb-10">
                We don&apos;t just execute campaigns; we build the automated frameworks that define how brands scale in the digital age. We&apos;re looking for outliers who thrive at the intersection of logic and creativity.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Zap, title: "Deep Tech Stack", desc: "Work with n8n, advanced analytics, and GEO." },
                  { icon: Star, title: "High Autonomy", desc: "Results-only work environment." },
                ].map((item, i) => (
                  <div key={i} className="glass p-6 rounded-2xl border-dim">
                    <item.icon className="text-brand-accent mb-4" size={24} />
                    <h4 className="text-[#0D1117] font-bold mb-2">{item.title}</h4>
                    <p className="text-[#0D1117]/40 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            
            <Reveal delay={0.2}>
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-brand-accent uppercase tracking-widest mb-6">Open Protocols</h3>
                {roles.map((role, i) => (
                  <div key={i} className="glass p-6 rounded-2xl border-dim flex items-center justify-between group hover:border-brand-accent/30 transition-all ">
                    <div>
                      <h4 className="text-lg font-bold text-[#0D1117] mb-1">{role.title}</h4>
                      <div className="flex gap-4 text-[0.65rem] text-[#0D1117]/30 uppercase tracking-widest">
                        <span>{role.team}</span>
                        <span>{role.location}</span>
                        <span className="text-brand-accent/60">{role.type}</span>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-brand-offwhite/5 flex items-center justify-center group-hover:bg-brand-accent group-hover:text-[#0D1117] transition-all">
                      <ArrowRight size={18} />
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
