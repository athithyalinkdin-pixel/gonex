"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";
import { Bot, Workflow, Database, MessageCircle, Mic, Brain } from "lucide-react";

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

const nodes = [
  { icon: Workflow, title: "n8n Workflows", body: "Visual node-based pipelines mapping deep CRM integrations with your marketing stack.", color: "from-brand-accent/10" },
  { icon: Bot, title: "Automated Sales Funnels", body: "AI-powered systems handling lead qualification, follow-up, and CRM pipeline updates with speed.", color: "from-blue-500/10" },
  { icon: MessageCircle, title: "WhatsApp Automation", body: "Twilio-powered WhatsApp broadcasts, drip campaigns, and lead nurturing flows at scale.", color: "from-brand-accent/10" },
  { icon: Database, title: "Creative Copy Engines", body: "Automated content generation tools built to draft and test high-impact ad creatives at scale.", color: "from-purple-500/10" },
  { icon: Mic, title: "Voice Flow Integration", body: "Smart automated routing and instant voice callbacks for incoming web leads.", color: "from-orange-500/10" },
  { icon: Brain, title: "Analytics & Attribution", body: "Advanced predictive data pipelines tracking conversion metrics and campaign ROI.", color: "from-pink-500/10" },
];

export default function AISolutions() {
  return (
    <div className="bg-brand-white">
      <ParallaxVideoSection src="/video/video (19).mp4" opacity={0.35} heightVh={65} overlayClass="overlay-light" className="flex items-center">
        <div className="container mx-auto px-6 md:px-12 py-24 md:py-32 text-center">
          <Reveal>
            <p className="section-label mb-6 justify-center flex">Marketing Speed</p>
            <h1 className="text-6xl md:text-8xl font-black text-[#0D1117] leading-[0.95] mx-auto text-center">
              Campaigns That<br />
              <span className="text-grad-accent">Never Sleep.</span>
            </h1>
          </Reveal>
        </div>
      </ParallaxVideoSection>

      {/* Node grid */}
      <ParallaxVideoSection src="/video/mp4.mp4" opacity={0.18} heightVh={0} overlayClass="overlay-light" className="py-32 bg-[#F5F7F9]">
        <div className="container mx-auto px-6 md:px-12">
          <Reveal className="mb-16">
            <p className="section-label mb-4 justify-center flex">System Architecture</p>
            <h2 className="text-5xl font-black text-[#0D1117]">Operations <span className="text-grad-accent">Network.</span></h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {nodes.map((n, i) => (
              <Reveal key={n.title} delay={i * 0.08}>
                <div className={`glass glow-accent-hover rounded-2xl p-8 flex flex-col gap-5 bg-gradient-to-br ${n.color} to-transparent`}>
                  <n.icon className="text-brand-accent w-10 h-10" />
                  <h3 className="text-xl font-black text-[#0D1117]">{n.title}</h3>
                  <p className="text-sm text-[#0D1117]/50 leading-relaxed">{n.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </ParallaxVideoSection>

      {/* Progress bars */}
      <section className="py-32 bg-brand-white relative">
        <div className="absolute inset-0 grid-texture opacity-15" />
        <div className="container mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <h2 className="text-5xl font-black text-[#0D1117] mb-6">Platform <span className="text-grad-accent">Performance.</span></h2>
            <p className="text-[#0D1117]/50 leading-relaxed max-w-md">Built on enterprise-grade infrastructure with zero single points of failure.</p>
          </Reveal>
          <div className="space-y-5">
            {[
              { label: "n8n Workflow Reliability", pct: 99 },
              { label: "CRM Automation Coverage", pct: 92 },
              { label: "Voice System Uptime",   pct: 99 },
              { label: "Analytics Engine Accuracy",   pct: 94 },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i * 0.1}>
                <div className="glass rounded-xl p-5 flex flex-col gap-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#0D1117]/30 font-medium">{item.label}</span>
                    <span className="text-brand-accent font-bold">{item.pct}%</span>
                  </div>
                  <div className="h-1 bg-brand-offwhite/10 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-brand-accent rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    />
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
