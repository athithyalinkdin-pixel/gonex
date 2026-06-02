"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";
import { Activity, Zap, TrendingUp, Shield, BarChart3, Database, ArrowRight } from "lucide-react";

// Recharts must be rendered client-side only
const Chart = dynamic(() => import("./dashboard-chart"), { ssr: false });

export default function ClientDashboard() {
  return (
    <div className="flex min-h-screen bg-brand-white pt-24 relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 grid-texture opacity-10 pointer-events-none" />
      
      {/* Sidebar */}
      <div className="w-72 bg-brand-white2 border-r border-brand-accent/10 p-8 hidden xl:flex flex-col relative z-20">
        <div className="mb-12">
          <h2 className="font-black tracking-[0.2em] text-brand-accent text-[0.65rem] uppercase mb-1">
            Command Center
          </h2>
          <p className="text-[#0D1117]/20 text-[0.6rem] uppercase tracking-widest">Protocol v4.0.1</p>
        </div>
        
        <nav className="space-y-2">
          {[
            { name: "Live Telemetry", icon: Activity, active: true },
            { name: "Analytics Vault", icon: BarChart3 },
            { name: "Automation Nodes", icon: Database },
            { name: "Security Protocols", icon: Shield },
          ].map((item, i) => (
            <div key={i} className={`flex items-center gap-4 px-4 py-3 rounded-xl  transition-all ${item.active ? "bg-brand-accent/10 text-brand-accent border border-brand-accent/20" : "text-[#0D1117]/40 hover:text-[#0D1117] hover:bg-brand-offwhite/5"}`}>
              <item.icon size={18} />
              <span className="text-sm font-bold">{item.name}</span>
            </div>
          ))}
        </nav>

        <div className="mt-auto glass p-6 rounded-2xl border-dim">
          <p className="text-[0.6rem] text-[#0D1117]/30 uppercase tracking-[0.15em] mb-3">Architect On Call</p>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-accent/20 border border-brand-accent/40" />
            <div>
              <p className="text-xs font-bold text-[#0D1117]">Sarah C.</p>
              <p className="text-[0.6rem] text-brand-accent animate-pulse">Online</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-12 relative z-10 overflow-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-brand-accent animate-ping" />
              <span className="text-[0.65rem] font-bold text-brand-accent uppercase tracking-[0.2em]">Live Acquisition Feed</span>
            </div>
            <h1 className="text-5xl font-black text-[#0D1117] leading-tight mx-auto text-center">Growth<br /><span className="text-grad-accent">Visualization.</span></h1>
          </div>
          
          <div className="flex gap-4">
            <div className="px-8 py-5 glass rounded-2xl border-dim">
              <p className="text-[0.6rem] font-bold text-[#0D1117]/30 mb-2 uppercase tracking-widest">Active Leads</p>
              <p className="text-3xl font-black text-brand-accent">8,492</p>
            </div>
            <div className="px-8 py-5 bg-brand-accent text-[#0D1117] rounded-2xl shadow-[0_0_40px_rgba(152,208,40,0.2)]">
              <p className="text-[0.6rem] font-black opacity-40 mb-2 uppercase tracking-widest">Conversion ROI</p>
              <p className="text-3xl font-black">+412%</p>
            </div>
          </div>
        </motion.div>

        {/* Hero Chart Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 glass rounded-[2.5rem] p-8 border-dim min-h-[500px] flex flex-col">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-lg font-bold text-[#0D1117]">Acquisition Trajectory</h3>
              <div className="flex gap-2">
                {['24H', '7D', '30D'].map(t => (
                  <button key={t} className={`px-4 py-1.5 rounded-lg text-[0.6rem] font-bold ${t === '7D' ? 'bg-brand-accent text-[#0D1117]' : 'bg-brand-offwhite/5 text-[#0D1117]/40'}`}>{t}</button>
                ))}
              </div>
            </div>
            <div className="flex-1 w-full">
              <Chart />
            </div>
          </div>

          <div className="space-y-8">
            <div className="glass rounded-[2rem] p-8 border-dim">
              <h4 className="text-xs font-bold text-[#0D1117]/40 uppercase tracking-widest mb-6">System Health</h4>
              <div className="space-y-6">
                {[
                  { label: "AI Node Uptime", pct: 99.9, color: "bg-brand-accent" },
                  { label: "GEO Reach", pct: 84, color: "bg-blue-400" },
                  { label: "n8n Integrity", pct: 96, color: "bg-purple-400" },
                ].map((s, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-[0.65rem] font-bold mb-2">
                      <span className="text-[#0D1117]/30">{s.label}</span>
                      <span className="text-[#0D1117]">{s.pct}%</span>
                    </div>
                    <div className="h-1 bg-brand-offwhite/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${s.pct}%` }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className={`h-full ${s.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-brand-accent/20 to-[#FFFFFF] rounded-[2rem] p-8 border border-brand-accent/20 relative overflow-hidden group ">
              <div className="relative z-10">
                <TrendingUp className="text-brand-accent mb-4" size={32} />
                <h4 className="text-xl font-bold text-[#0D1117] mb-2">Scaling Protocol</h4>
                <p className="text-[#0D1117]/40 text-xs leading-relaxed mb-6">Your current trajectory suggests a 22% increase in conversion efficiency if GEO nodes are scaled.</p>
                <button className="flex items-center gap-2 text-brand-accent text-[0.7rem] font-bold uppercase tracking-[0.2em] group-hover:gap-3 transition-all">
                  Initiate Scale <ArrowRight size={14} />
                </button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/10 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
