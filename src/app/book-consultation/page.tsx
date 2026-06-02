"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";
import { Calendar, Clock, Globe, ArrowRight } from "lucide-react";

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

export default function BookConsultation() {
  return (
    <div className="bg-brand-white">
      <ParallaxVideoSection src="/video/c_b_a_d_a_mp_.mp4" opacity={0.3} heightVh={100} overlayClass="overlay-light" className="flex items-center">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-24">
          <Reveal>
            <p className="section-label mb-6 justify-center flex">Strategic Alignment</p>
            <h1 className="text-6xl md:text-7xl font-black text-[#0D1117] leading-[0.95] mb-8 mx-auto text-center">
              Initiate<br />
              <span className="text-grad-accent">Protocol.</span>
            </h1>
            <p className="text-xl text-[#0D1117]/50 mb-10 leading-relaxed mx-auto max-w-lg">
              Book a 30-minute high-level architectural review. We&apos;ll analyze your current friction points and map a trajectory for autonomous scale.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Clock, text: "30 Minutes Technical Audit" },
                { icon: Globe, text: "Remote via Secure Video Link" },
                { icon: Calendar, text: "Direct Architect Access" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-[#0D1117]/45">
                  <div className="w-10 h-10 rounded-full bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center">
                    <item.icon className="text-brand-accent w-5 h-5" />
                  </div>
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            {/* Placeholder for Calendly or Scheduling Widget */}
            <div className="glass rounded-3xl p-1 overflow-hidden min-h-[600px] glow-accent border-dim bg-brand-white/40 backdrop-blur-3xl">
              <div className="w-full h-full bg-brand-offwhite/5 flex flex-col items-center justify-center text-center p-12">
                <div className="w-20 h-20 rounded-full border-2 border-brand-accent/30 border-t-brand-accent animate-spin mb-8" />
                <h3 className="text-2xl font-black text-[#0D1117] mb-4">Synchronizing Schedule</h3>
                <p className="text-[#0D1117]/40 text-sm max-w-xs">Connecting to secure availability node...</p>
                
                {/* Simulated booking interface */}
                <div className="mt-12 w-full grid grid-cols-3 gap-3">
                  {[1,2,3,4,5,6,7,8,9].map(i => (
                    <div key={i} className="h-12 glass rounded-lg border-dim opacity-20" />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </ParallaxVideoSection>
    </div>
  );
}
