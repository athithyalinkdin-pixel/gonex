"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";
import { Check } from "lucide-react";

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

const tiers = [
  {
    name: "Growth", price: "$2k", period: "/mo",
    desc: "Perfect for scaling startups ready to systematize.",
    features: ["Advanced SEO Silos", "Performance Marketing", "Monthly Strategy Call", "Analytics Dashboard"],
    popular: false,
  },
  {
    name: "Scale", price: "$4k", period: "/mo",
    desc: "For businesses ready to deploy autonomous pipelines.",
    features: ["Everything in Growth", "Custom n8n Workflows", "WhatsApp Automation", "Omnichannel Automation", "Priority Support"],
    popular: true,
  },
  {
    name: "Enterprise", price: "Custom", period: "",
    desc: "Full-stack autonomous operations for market leaders.",
    features: ["Everything in Scale", "Dedicated CRM Integration", "Advanced Analytics & Attribution", "Custom Integrations", "White-Glove Onboarding"],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <div className="bg-brand-white">
      <ParallaxVideoSection src="/video/video (15).mp4" opacity={0.25} heightVh={55} overlayClass="overlay-light" className="flex items-center">
        <div className="container mx-auto px-6 md:px-12 pb-20 pt-32 text-center max-w-2xl mx-auto">
          <Reveal>
            <p className="section-label mb-6 justify-center flex">Investment Structures</p>
            <h1 className="text-6xl md:text-7xl font-black text-[#0D1117] leading-[0.95] mx-auto text-center">
              Transparent<br /><span className="text-grad-accent">Architecture.</span>
            </h1>
          </Reveal>
        </div>
      </ParallaxVideoSection>

      <section className="py-24 bg-brand-white relative">
        <div className="absolute inset-0 grid-texture opacity-15" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {tiers.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <div className={`glass rounded-3xl p-10 flex flex-col gap-6 relative ${t.popular ? "border border-brand-accent/40 shadow-[0_0_60px_rgba(152,208,40,0.12)]" : "border-dim"}`}>
                  {t.popular && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <span className="bg-brand-accent text-[#0D1117] text-xs font-black px-4 py-1.5 rounded-full tracking-widest uppercase">Most Popular</span>
                    </div>
                  )}
                  <h3 className="text-xl font-black text-[#0D1117]">{t.name}</h3>
                  <div className="flex items-end gap-1">
                    <span className="text-5xl font-black text-grad-accent">{t.price}</span>
                    {t.period && <span className="text-[#0D1117]/40 text-lg pb-1">{t.period}</span>}
                  </div>
                  <p className="text-[#0D1117]/50 text-sm">{t.desc}</p>
                  <ul className="space-y-3 flex-1">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm text-[#0D1117]/45">
                        <Check size={14} className="text-brand-accent shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-4 rounded-xl font-bold text-sm transition-all ${t.popular ? "btn-primary justify-center" : "glass border-dim text-[#0D1117]/45 hover:text-brand-accent hover:border-brand-accent/30"}`}>
                    Deploy {t.name}
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
