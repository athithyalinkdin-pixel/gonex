"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, BarChart3, Bot, Search, Workflow } from "lucide-react";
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

const projects = [
  {
    title: "CRM Revenue Automation",
    category: "n8n + lifecycle marketing",
    result: "+42%",
    metric: "qualified pipeline",
    icon: Workflow,
    video: "/video/video (19).mp4",
  },
  {
    title: "Revenue Funnel Automation",
    category: "Conversational Flows",
    result: "24/7",
    metric: "lead qualification",
    icon: Bot,
    video: "/video/video (18).mp4",
  },
  {
    title: "Programmatic SEO Engine",
    category: "GEO search architecture",
    result: "310%",
    metric: "organic growth",
    icon: Search,
    video: "/video/video (20).mp4",
  },
  {
    title: "Paid Acquisition Rebuild",
    category: "performance marketing",
    result: "-28%",
    metric: "acquisition cost",
    icon: BarChart3,
    video: "/video/video (16).mp4",
  },
];

export default function Projects() {
  return (
    <div className="bg-brand-white">
      <ParallaxVideoSection
        src="/video/video (16).mp4"
        opacity={0.28}
        heightVh={68}
        overlayClass="overlay-light"
        className="flex items-center"
      >
        <div className="container mx-auto px-6 md:px-12 py-24 md:py-32 text-center">
          <Reveal>
            <p className="section-label mb-6 justify-center flex">Proof of Work</p>
            <h1 className="text-6xl md:text-8xl font-black text-[#0D1117] leading-[0.95] mx-auto text-center">
              Growth Systems<br />
              <span className="text-grad-accent">In Production.</span>
            </h1>
          </Reveal>
        </div>
      </ParallaxVideoSection>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-texture opacity-15" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.08}>
                <article className="group relative min-h-[420px] overflow-hidden rounded-3xl border border-transparent bg-[#0D1117] shadow-2xl p-8 flex flex-col justify-between">
                  <video
                    src={project.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover opacity-40 grayscale transition-all duration-700 group-hover:opacity-70 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/60 to-transparent" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="tag">{project.category}</span>
                    <project.icon className="h-7 w-7 text-brand-accent" />
                  </div>

                  <div className="relative z-10">
                    <div className="mb-5 text-7xl font-black text-grad-accent">{project.result}</div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F5F7F9]/50">
                      {project.metric}
                    </p>
                    <h2 className="text-3xl md:text-4xl font-black text-[#F5F7F9]">{project.title}</h2>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25} className="mt-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="max-w-2xl text-[#0D1117]/50 leading-relaxed">
              Every project is built around measurable acquisition, automation, retention, or conversion outcomes.
            </p>
            <Link href="/case-studies" className="btn-primary">
              View Case Studies <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
