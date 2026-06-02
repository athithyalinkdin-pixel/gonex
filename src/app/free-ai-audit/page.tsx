"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";
import { ArrowRight, Bot, Zap, Shield, BarChart3, Globe } from "lucide-react";

export default function FreeAIAudit() {
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  return (
    <div className="bg-brand-white min-h-screen">
      <ParallaxVideoSection src="/video/video (17).mp4" opacity={0.25} heightVh={100} overlayClass="overlay-light" className="flex items-center">
        <div className="container mx-auto px-6 md:px-12 pt-24 max-w-4xl">
          <div className="text-center mb-16">
            <div className="tag mb-6">Diagnostic v1.0</div>
            <h1 className="text-6xl md:text-7xl font-black text-[#0D1117] leading-tight mb-6 mx-auto text-center">
              Free Growth <span className="text-grad-accent">Audit.</span>
            </h1>
            <p className="text-[#0D1117]/40 text-lg max-w-xl mx-auto">Identify campaign leakage and map digital growth opportunities in 120 seconds.</p>
          </div>

          <div className="glass rounded-[3rem] p-8 md:p-16 border-dim relative overflow-hidden">
            {/* Progress Bar */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-brand-offwhite/5">
              <motion.div 
                className="h-full bg-brand-accent"
                animate={{ width: `${(step / totalSteps) * 100}%` }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              />
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="space-y-4">
                    <h3 className="text-2xl font-black text-[#0D1117]">Primary Objectives</h3>
                    <p className="text-[#0D1117]/40 text-sm">Select the core metrics you intend to optimize.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { icon: BarChart3, label: "Lead Acquisition" },
                      { icon: Zap, label: "Operational Speed" },
                      { icon: Bot, label: "Conversational Flows" },
                      { icon: Shield, label: "System Reliability" },
                    ].map((item, i) => (
                      <div key={i} className="glass p-6 rounded-2xl border-dim  hover:border-brand-accent/40 transition-all flex items-center gap-4 group">
                        <item.icon className="text-brand-accent" size={20} />
                        <span className="font-bold text-[#0D1117] group-hover:text-brand-accent">{item.label}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setStep(2)} className="btn-primary w-full justify-center py-5">Next Phase <ArrowRight size={16} /></button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="space-y-4">
                    <h3 className="text-2xl font-black text-[#0D1117]">System Environment</h3>
                    <p className="text-[#0D1117]/40 text-sm">What is your current monthly ad spend?</p>
                  </div>
                  <div className="space-y-4">
                    {[
                      "$0 – $10,000",
                      "$10,000 – $50,000",
                      "$50,000 – $250,000",
                      "$250,000+",
                    ].map((label, i) => (
                      <div key={i} className="glass p-5 rounded-2xl border-dim  hover:border-brand-accent/40 transition-all flex items-center justify-between group">
                        <span className="font-bold text-[#0D1117] group-hover:text-brand-accent">{label}</span>
                        <div className="w-5 h-5 rounded-full border-2 border-brand-offwhite/10 group-hover:border-brand-accent" />
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <button onClick={() => setStep(1)} className="btn-ghost px-8">Back</button>
                    <button onClick={() => setStep(3)} className="btn-primary flex-1 justify-center py-5">Generate Report <ArrowRight size={16} /></button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8 text-center py-10"
                >
                  <div className="w-20 h-20 rounded-full bg-brand-accent/20 flex items-center justify-center mx-auto mb-8 border border-brand-accent/40">
                    <Globe className="text-brand-accent animate-spin-slow" size={32} />
                  </div>
                  <h3 className="text-3xl font-black text-[#0D1117]">Analysis Complete.</h3>
                  <p className="text-[#0D1117]/40 text-sm max-w-xs mx-auto">We&apos;ve identified 4 critical automation nodes. Where should we send your protocol document?</p>
                  <input type="email" placeholder="alex@company.com" className="w-full bg-brand-offwhite/5 border border-brand-accent/15 rounded-xl px-5 py-5 text-[#0D1117] placeholder:text-[#0D1117]/25 focus:outline-none focus:border-brand-accent/50 transition-colors text-center" />
                  <button className="btn-primary w-full justify-center py-5">Receive Protocol <ArrowRight size={16} /></button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </ParallaxVideoSection>
    </div>
  );
}
