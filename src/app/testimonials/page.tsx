"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Quote, Star } from "lucide-react";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-70px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const testimonials = [
  {
    quote:
      "GoNex rebuilt our acquisition engine from campaign chaos into a system we can actually scale. The automation layer paid for itself in the first month.",
    name: "Anika Rao",
    role: "Founder, B2B SaaS",
    metric: "+38% SQL growth",
  },
  {
    quote:
      "Their team thinks like operators, not vendors. We got clear dashboards, faster follow-up, and a lead flow that finally matched our sales process.",
    name: "Marcus Lee",
    role: "Revenue Director, Healthcare",
    metric: "89% response rate",
  },
  {
    quote:
      "The SEO and content marketing architecture gave us topical authority in markets where we had almost no organic footprint before.",
    name: "Priya Menon",
    role: "CMO, Fintech Platform",
    metric: "3.1x organic traffic",
  },
  {
    quote:
      "They connected ads, CRM, email, and WhatsApp into one acquisition machine. We stopped losing leads between tools.",
    name: "Daniel Ortiz",
    role: "COO, Education Brand",
    metric: "-24% CAC",
  },
];

const images = [
  "/images/ChatGPT Image May 16, 2026, 12_16_55 PM.png",
  "/images/ChatGPT Image May 16, 2026, 12_18_28 PM.png",
  "/images/ChatGPT Image May 16, 2026, 12_18_33 PM.png",
  "/images/ChatGPT Image May 16, 2026, 12_19_07 PM.png",
];

export default function Testimonials() {
  return (
    <div className="bg-brand-white">
      <ParallaxVideoSection
        src="/video/video (18).mp4"
        opacity={0.36}
        heightVh={78}
        overlayClass="overlay-light"
        className="flex items-center"
      >
        <div className="container mx-auto px-6 md:px-12 pt-24 text-center">
          <Reveal className="mx-auto max-w-5xl text-center">
            <p className="section-label mb-6 justify-center flex">Client Signal</p>
            <h1 className="text-5xl md:text-7xl xl:text-8xl font-black text-[#0D1117] leading-[0.95] mx-auto text-center">
              Trusted By<br />
              <span className="text-grad-accent">Growth Teams.</span>
            </h1>
            <p className="mt-8 text-lg md:text-xl text-[#0D1117]/55 max-w-3xl mx-auto leading-relaxed">
              Results from teams that use GoNex Labs to connect acquisition, automation, content, and CRM execution.
            </p>
          </Reveal>
        </div>
      </ParallaxVideoSection>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-texture opacity-15" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.08}>
                <article className="glass glow-accent-hover rounded-3xl border-dim overflow-hidden h-full flex flex-col">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={images[index % images.length]}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover opacity-70 transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/20 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between">
                      <Quote className="h-9 w-9 text-brand-accent" />
                      <div className="flex gap-1 text-brand-accent">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} size={14} fill="currentColor" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="p-8 md:p-10 flex flex-col gap-8 flex-1">
                    <p className="text-xl md:text-2xl font-semibold leading-snug text-[#0D1117]/80">
                      {item.quote}
                    </p>
                    <div className="mt-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-brand-offwhite/8 pt-6">
                      <div>
                        <h2 className="text-lg font-black text-[#0D1117]">{item.name}</h2>
                        <p className="text-sm text-[#0D1117]/40">{item.role}</p>
                      </div>
                      <span className="text-brand-accent text-xs font-bold uppercase tracking-[0.2em]">
                        {item.metric}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25} className="mt-16 glass rounded-3xl border-dim p-8 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <p className="section-label mb-4 justify-center flex">Ready For The Next Result?</p>
              <h2 className="text-3xl md:text-5xl font-black text-[#0D1117]">
                Build a measurable growth system.
              </h2>
            </div>
            <Link href="/book-consultation" className="btn-primary shrink-0">
              Book Strategy Call <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
