"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";
import Link from "next/link";
import { ArrowRight, Layout, Play, ExternalLink } from "lucide-react";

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

const projects = [
  { title: "Nexus OS", category: "Acquisition Engine", video: "/video/video (15).mp4", year: "2024" },
  { title: "HyperScale", category: "Growth Silos", video: "/video/video (16).mp4", year: "2024" },
  { title: "Quantum Lead", category: "Acquisition", video: "/video/video (17).mp4", year: "2023" },
  { title: "Echo Flow", category: "Voice Automation", video: "/video/video (18).mp4", year: "2023" },
  { title: "Atlas Node", category: "Data Pipeline", video: "/video/video (19).mp4", year: "2024" },
  { title: "Oracle GEO", category: "Search Int.", video: "/video/video (20).mp4", year: "2024" },
];

export default function Portfolio() {
  return (
    <div className="bg-brand-white">
      <ParallaxVideoSection src="/video/video (16).mp4" opacity={0.3} heightVh={65} overlayClass="overlay-light" className="flex items-center">
        <div className="container mx-auto px-6 md:px-12 py-24 md:py-32 text-center">
          <Reveal>
            <p className="section-label mb-6 justify-center flex">Archive of Excellence</p>
            <h1 className="text-6xl md:text-8xl font-black text-[#0D1117] leading-[0.95] mx-auto text-center">
              Systems<br />
              <span className="text-grad-accent">Portfolio.</span>
            </h1>
          </Reveal>
        </div>
      </ParallaxVideoSection>

      <section className="py-24 bg-brand-white relative">
        <div className="absolute inset-0 grid-texture opacity-15" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className="group relative overflow-hidden rounded-[2.5rem] bg-[#0D1117] shadow-xl aspect-[16/10] ">
                  <video src={p.video} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-70 transition-all duration-1000 scale-110 group-hover:scale-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/40 to-transparent opacity-90" />
                  
                  <div className="absolute inset-0 p-12 flex flex-col justify-end">
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="flex gap-3 text-[0.65rem] font-bold text-brand-accent uppercase tracking-[0.2em] mb-4">
                          <span>{p.category}</span>
                          <span className="opacity-40">/</span>
                          <span>{p.year}</span>
                        </div>
                        <h3 className="text-4xl font-black text-[#F5F7F9] group-hover:text-grad-accent transition-colors">{p.title}</h3>
                      </div>
                      <div className="w-16 h-16 rounded-full glass border-brand-accent/20 flex items-center justify-center text-[#F5F7F9] group-hover:bg-brand-accent group-hover:text-[#0D1117] transition-all transform group-hover:rotate-45">
                        <ArrowRight size={28} />
                      </div>
                    </div>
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
