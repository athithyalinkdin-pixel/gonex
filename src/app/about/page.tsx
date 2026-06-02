"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";
import Link from "next/link";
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

export default function About() {
  const milestones = [
    { year: "2022", title: "Genesis Protocol", body: "Founded at the intersection of biomedical engineering precision and digital systems design." },
    { year: "2023", title: "First Automation Launch", body: "Launched our first automated n8n workflow pipeline for an enterprise retail client." },
    { year: "2024", title: "Scale Operations", body: "Expanded to 40+ enterprise clients across real estate, healthcare, and SaaS verticals." },
    { year: "2025", title: "Nexus Architecture", body: "Released our proprietary GEO (Generative Engine Optimization) framework." },
  ];

  return (
    <div className="bg-brand-white">
      {/* HERO */}
      <ParallaxVideoSection src="/video/video (21).mp4" opacity={0.28} heightVh={70} overlayClass="overlay-light" className="flex items-center">
        <div className="container mx-auto px-6 md:px-12 py-24 md:py-32 text-center">
          <Reveal>
            <p className="section-label mb-6 justify-center flex">Our Story</p>
            <h1 className="text-6xl md:text-8xl font-black text-[#0D1117] leading-[0.95] mx-auto text-center">
              The Architects of<br />
              <span className="text-grad-accent">Algorithmic Growth.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xl text-[#0D1117]/50 mx-auto max-w-2xl mt-8 leading-relaxed">
              GoNex Labs bridges the gap between biomedical engineering precision and digital scale. We build self-optimizing digital operations that compound.
            </p>
          </Reveal>
        </div>
      </ParallaxVideoSection>

      {/* INFINITE MARQUEE TIMELINE */}
      <section className="py-24 relative overflow-hidden bg-[#F5F7F9]">
        <div className="absolute inset-0 grid-texture opacity-20" />
        
        <div className="container mx-auto px-6 md:px-12 mb-16 relative z-10 text-center">
          <Reveal>
            <p className="section-label mb-4 justify-center flex">Founder&apos;s Vision</p>
            <h2 className="text-4xl md:text-5xl font-black text-[#0D1117]">Timeline of Evolution</h2>
          </Reveal>
        </div>

        {/* Marquee Loop */}
        <div className="relative w-full overflow-hidden flex z-10 py-4">
          <motion.div 
            className="flex gap-8 px-4 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 25, ease: "linear", repeat: Infinity }}
          >
            {/* We duplicate the array to create a seamless loop */}
            {[...milestones, ...milestones, ...milestones].map((m, i) => (
              <div key={i} className="w-[380px] shrink-0 glass rounded-3xl p-10 flex flex-col gap-5 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-brand-accent font-black text-4xl">{m.year}</span>
                <h3 className="text-2xl font-black text-[#0D1117]">{m.title}</h3>
                <p className="text-[#0D1117]/50 text-sm leading-relaxed">{m.body}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TEAM CTA */}
      <ParallaxVideoSection src="/video/c_b_a_d_a_mp_.mp4" opacity={0.2} heightVh={0} overlayClass="overlay-light" className="py-32">
        <div className="container mx-auto px-6 md:px-12 text-center max-w-2xl mx-auto">
          <Reveal>
            <h2 className="text-5xl font-black text-[#0D1117] mb-6">
              Ready to Build <span className="text-grad-accent">Together?</span>
            </h2>
            <p className="text-[#0D1117]/50 mb-10">Join 40+ enterprise clients scaling through automated growth.</p>
            <Link href="/book-consultation" className="btn-primary text-base px-8 py-5">
              Book Strategy Call <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </ParallaxVideoSection>
    </div>
  );
}
