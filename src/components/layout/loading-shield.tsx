"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingShield() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate load progress
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + Math.random() * 18;
      });
    }, 80);

    const timer = setTimeout(() => setLoading(false), 1400);
    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  // Lock scrolling during loading
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [loading]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="shield"
          className={`fixed inset-0 z-[9998] bg-brand-dark flex flex-col items-center justify-center gap-8 ${
            !loading ? "pointer-events-none" : ""
          }`}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Grid texture bg */}
          <div className="absolute inset-0 grid-texture opacity-40 pointer-events-none" />

          {/* Radial lime glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[500px] h-[500px] rounded-full bg-brand-accent/5 blur-[130px]" />
          </div>

          {/* Central Logo & Spinner Container */}
          <div className="relative z-10 flex flex-col items-center justify-center">
            {/* The Large High-Tech Rotating Segmented Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-72 h-72 md:w-96 md:h-96 relative flex items-center justify-center"
            >
              <Image
                src="/brand/loading-animation.png"
                alt=""
                fill
                priority
                sizes="(min-width: 768px) 384px, 288px"
                className="object-contain mix-blend-screen opacity-90 filter drop-shadow-[0_0_30px_rgba(34,197,94,0.4)]"
              />
            </motion.div>

            {/* Inner Brand Logo Mark with interactive Pulsing/Scale animation */}
            <div className="absolute flex flex-col items-center justify-center transform -translate-x-[8px] translate-y-[11px] md:-translate-x-[12px] md:translate-y-[16px]">
              <motion.div
                animate={{ 
                  scale: [0.96, 1.04, 0.96],
                  opacity: [0.9, 1, 0.9]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="relative w-18 h-18 md:w-24 md:h-24"
              >
                <Image
                  src="/brand/gonex-logomark.png"
                  alt="GoNex Labs Logomark"
                  fill
                  priority
                  sizes="(min-width: 768px) 96px, 72px"
                  className="object-contain filter drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                />
              </motion.div>
            </div>
          </div>

          {/* Progress bar container */}
          <div className="relative z-10 flex flex-col items-center gap-3 mt-4">
            <div className="w-56 h-[3px] bg-brand-mid/30 rounded-full overflow-hidden border border-white/5">
              <motion.div
                className="h-full bg-gradient-to-r from-brand-primary to-brand-accent origin-left"
                animate={{ scaleX: Math.min(progress, 100) / 100 }}
                transition={{ ease: "easeOut" }}
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[0.65rem] font-mono tracking-widest text-brand-accent font-bold">
                {Math.min(Math.round(progress), 100)}%
              </span>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.3 }}
            className="relative z-10 text-[0.65rem] tracking-[0.3em] uppercase text-brand-accent font-bold"
          >
            Initializing Systems
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
