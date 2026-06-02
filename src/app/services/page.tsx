"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";
import { BarChart2, Bot, Workflow, Globe, Shield, Zap } from "lucide-react";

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

const services = [
  { icon: BarChart2, title: "Performance Marketing", body: "Multi-channel acquisition systems with predictive ML optimization lowering CAC up to 42%.", metric: "42% Lower CAC" },
  { icon: Bot, title: "Omnichannel Automation", body: "Deploy automated workflows handling leads, CRM syncing, and customer follow-up 24/7 with speed.", metric: "24/7 Operation" },
  { icon: Workflow, title: "GEO & SEO Silos", body: "Generative Engine Optimization frameworks and programmatic content engines dominating search.", metric: "+180% Organic Traffic" },
  { icon: Globe, title: "n8n Workflow Automation", body: "Visual node-based pipelines connecting CRM, WhatsApp, email, and payment stacks.", metric: "∞ Automations" },
  { icon: Shield, title: "Full-Stack Development", body: "Production-grade web infrastructure built for speed, scale, and seamless integrations.", metric: "99.9% Uptime" },
  { icon: Zap, title: "Brand & Creative Systems", body: "Visual identities and motion systems positioning your brand as a premium market authority.", metric: "3× Brand Recall" },
];

export default function Services() {
  return (
    <div className="bg-brand-white">
      <ParallaxVideoSection src="/video/video (16).mp4" opacity={0.30} heightVh={65} overlayClass="overlay-light" className="flex items-center">
        <div className="container mx-auto px-6 md:px-12 py-24 md:py-32 text-center">
          <Reveal>
            <p className="section-label mb-6 justify-center flex">What We Build</p>
            <h1 className="text-6xl md:text-8xl font-black text-[#0D1117] leading-[0.95] mx-auto text-center">
              Performance<br />
              <span className="text-grad-accent">Architecture.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xl text-[#0D1117]/50 mx-auto max-w-xl mt-8 leading-relaxed">
              SEO Frameworks featuring GEO and programmatic content engines that lower Customer Acquisition Cost up to 42%.
            </p>
          </Reveal>
        </div>
      </ParallaxVideoSection>

      <section className="py-32 bg-brand-white relative">
        <div className="absolute inset-0 grid-texture opacity-15" />
        <div className="container mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="glass glow-accent-hover rounded-2xl p-8 flex flex-col gap-5 h-full group">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-xl bg-brand-accent/10 flex items-center justify-center border border-brand-accent/20">
                    <s.icon className="text-brand-accent w-6 h-6" />
                  </div>
                  <span className="tag">{s.metric}</span>
                </div>
                <h3 className="text-xl font-black text-[#0D1117]">{s.title}</h3>
                <p className="text-sm text-[#0D1117]/50 leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
