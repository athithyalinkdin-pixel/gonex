"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Calendar, Clock, Search, Sparkles, User } from "lucide-react";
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

const images = [
  "/images/ChatGPT Image May 16, 2026, 11_57_21 AM.png",
  "/images/ChatGPT Image May 16, 2026, 11_58_31 AM.png",
  "/images/ChatGPT Image May 16, 2026, 12_01_04 PM.png",
  "/images/ChatGPT Image May 16, 2026, 12_14_45 PM.png",
  "/images/ChatGPT Image May 16, 2026, 12_14_49 PM.png",
  "/images/ChatGPT Image May 16, 2026, 12_16_08 PM.png",
  "/images/ChatGPT Image May 16, 2026, 12_16_55 PM.png",
  "/images/ChatGPT Image May 16, 2026, 12_18_28 PM.png",
  "/images/ChatGPT Image May 16, 2026, 12_18_33 PM.png",
  "/images/ChatGPT Image May 16, 2026, 12_19_07 PM.png",
];

const posts = [
  {
    title: "AI Search Optimization in 2026: How Brands Win Visibility Inside ChatGPT, Gemini, and Perplexity",
    excerpt:
      "A practical guide to answer engine optimization, entity clarity, source authority, and content structures that help AI systems cite your brand with confidence.",
    category: "AI Search",
    date: "May 16, 2026",
    readTime: "12 min read",
    author: "GoNex Editorial",
    insight:
      "Start by mapping the exact questions buyers ask before they compare vendors. Build answer sections, source-backed proof blocks, schema, and comparison pages that help AI systems understand what your company does, who it serves, and why it should be cited.",
    image: images[0],
  },
  {
    title: "Generative Engine Optimization: The New SEO Playbook for Digital Marketing Agencies",
    excerpt:
      "Traditional rankings still matter, but AI-generated answers now shape buyer discovery. Here is the agency framework for building content that machines can understand and trust.",
    category: "GEO",
    date: "May 15, 2026",
    readTime: "10 min read",
    author: "Strategy Desk",
    insight:
      "The best GEO strategy combines expert-written pages, clear brand entities, technical crawlability, and third-party mentions. AI answer engines need consistent signals across your website, social profiles, reviews, and trusted publications.",
    image: images[1],
  },
  {
    title: "Agentic AI for Marketing Teams: From Campaign Tasks to Autonomous Growth Systems",
    excerpt:
      "AI agents are moving from experiments to operating layers. Learn where to deploy them first across lead routing, reporting, creative testing, and customer follow-up.",
    category: "AI Agents",
    date: "May 14, 2026",
    readTime: "9 min read",
    author: "Automation Lab",
    insight:
      "Use agents where the workflow has repeatable inputs, clear approval rules, and measurable outcomes. Lead routing, campaign QA, reporting, and CRM updates are safer starting points than fully autonomous strategy decisions.",
    image: images[2],
  },
  {
    title: "The AI Content Quality Update: Why Thin Automation Is Losing and Expert Systems Are Winning",
    excerpt:
      "Search and answer engines are getting better at detecting generic content. This post shows how to build expert-led articles, proof blocks, and unique data sections.",
    category: "Content SEO",
    date: "May 13, 2026",
    readTime: "11 min read",
    author: "Content Systems",
    insight:
      "High-performing AI-assisted content needs original examples, named frameworks, real screenshots, internal data, and human review. Generic summaries are easy to produce and even easier for users to ignore.",
    image: images[3],
  },
  {
    title: "n8n AI Workflows: 7 Automations Every Performance Marketing Agency Should Build",
    excerpt:
      "From ad anomaly alerts to CRM enrichment, these workflow patterns reduce manual work while keeping humans in control of strategy and approvals.",
    category: "Automation",
    date: "May 12, 2026",
    readTime: "8 min read",
    author: "Workflow Team",
    insight:
      "A practical workflow stack connects ads, CRM, email, WhatsApp, analytics, and AI review steps. The goal is not more automation for its own sake; it is faster response time with fewer dropped leads.",
    image: images[4],
  },
  {
    title: "AI Overviews and Zero-Click Journeys: How to Protect Organic Leads When Search Changes",
    excerpt:
      "When users get answers before clicking, brands need stronger snippets, comparison assets, schema, and bottom-funnel pages that earn action.",
    category: "Organic Growth",
    date: "May 11, 2026",
    readTime: "10 min read",
    author: "SEO Lab",
    insight:
      "Zero-click journeys reward brands that answer clearly and then offer the next useful action. Add calculators, templates, comparison tables, FAQs, and conversion paths that go beyond a simple informational page.",
    image: images[5],
  },
  {
    title: "Predictive Paid Media: How AI Budget Models Improve CAC, ROAS, and Creative Testing",
    excerpt:
      "A modern media buying system uses conversion lag, audience decay, creative fatigue, and incrementality signals before budget waste compounds.",
    category: "Paid Media",
    date: "May 10, 2026",
    readTime: "9 min read",
    author: "Performance Team",
    insight:
      "Predictive media systems watch creative fatigue, conversion delay, audience overlap, and offer performance. Teams that act on those signals earlier can protect budget before CAC spikes.",
    image: images[6],
  },
  {
    title: "AI CRM Enrichment: Turning Anonymous Demand Into Sales-Ready Intelligence",
    excerpt:
      "Connect form fills, chat signals, enrichment APIs, lead scoring, and automated follow-up to help sales teams prioritize the accounts most likely to convert.",
    category: "CRM",
    date: "May 09, 2026",
    readTime: "7 min read",
    author: "Revenue Ops",
    insight:
      "Enrichment works best when it helps sales prioritize action. Add company fit, intent signals, channel source, last interaction, and recommended next step directly into the record.",
    image: images[7],
  },
  {
    title: "Brand Authority in the AI Era: Entity SEO, Digital PR, and Trust Signals That Models Remember",
    excerpt:
      "Large language models reward consistent entities, credible mentions, expert profiles, and structured proof. Here is how to make authority machine-readable.",
    category: "Brand SEO",
    date: "May 08, 2026",
    readTime: "13 min read",
    author: "Authority Desk",
    insight:
      "Authority is built through repetition and trust. Use consistent founder bios, service descriptions, case studies, review profiles, citations, and structured data so models see one strong entity instead of scattered claims.",
    image: images[8],
  },
  {
    title: "The AI Marketing Stack for 2026: Tools, Data Flows, Dashboards, and Governance",
    excerpt:
      "A complete reference architecture for digital marketing teams that want automation without messy handoffs, duplicate data, or uncontrolled AI outputs.",
    category: "MarTech",
    date: "May 07, 2026",
    readTime: "14 min read",
    author: "Systems Team",
    insight:
      "A mature AI marketing stack needs clean data flows, permission controls, prompt libraries, dashboards, and escalation rules. Governance is what keeps automation useful after the first exciting demo.",
    image: images[9],
  },
];

const categories = ["All", "AI Search", "GEO", "AI Agents", "Automation", "Paid Media", "CRM"];

export default function Blog() {
  const [featured, ...rest] = posts;
  const secondary = rest.slice(0, 2);
  const gridPosts = rest.slice(2);

  return (
    <div className="bg-brand-white">
      <ParallaxVideoSection
        src="/video/video (21).mp4"
        opacity={0.38}
        heightVh={82}
        overlayClass="overlay-light"
        className="flex items-center"
      >
        <div className="container mx-auto px-6 md:px-12 relative z-10 pt-24">
          <Reveal className="max-w-5xl mx-auto text-center">
            <div className="tag mb-6">
              <Sparkles size={12} />
              Modern Marketing Intelligence
            </div>
            <h1 className="text-5xl md:text-7xl xl:text-8xl font-black text-[#0D1117] leading-[0.95] mb-8 mx-auto text-center">
              Marketing Updates For<br />
              <span className="text-grad-accent">Modern Growth Teams.</span>
            </h1>
            <p className="text-lg md:text-xl text-[#0D1117]/55 mx-auto max-w-3xl mx-auto leading-relaxed">
              Practical articles on digital marketing, automation, paid media, CRM intelligence, and the marketing systems brands need to stay visible in 2026.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="mt-10 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                className={`rounded-full border px-5 py-2 text-xs font-bold uppercase tracking-[0.16em] transition-all ${
                  category === "All"
                    ? "bg-brand-accent text-[#0D1117] border-brand-accent"
                    : "border-brand-offwhite/10 text-[#0D1117]/45 hover:border-brand-accent/40 hover:text-brand-accent"
                }`}
              >
                {category}
              </button>
            ))}
          </Reveal>
        </div>
      </ParallaxVideoSection>

      <section className="relative py-20">
        <div className="container mx-auto px-6 md:px-12">
          <Reveal>
            <Link
              href="#"
              className="group grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] overflow-hidden rounded-3xl border-dim glass glow-accent-hover"
            >
              <div className="relative min-h-[360px] lg:min-h-[560px] overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF]/70 via-transparent to-transparent" />
              </div>

              <article className="p-8 md:p-12 lg:p-14 flex flex-col justify-center">
                <div className="mb-8 flex flex-wrap items-center gap-3 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-[#0D1117]/35">
                  <span className="tag">{featured.category}</span>
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} /> {featured.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} /> {featured.readTime}
                  </span>
                </div>
                <h2 className="text-3xl md:text-5xl font-black text-[#0D1117] leading-tight mb-6 group-hover:text-grad-accent">
                  {featured.title}
                </h2>
                <p className="text-[#0D1117]/55 leading-relaxed mb-8 text-base md:text-lg">
                  {featured.excerpt}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-5 border-t border-brand-offwhite/8 pt-6">
                  <span className="flex items-center gap-2 text-[#0D1117]/35 text-xs font-semibold uppercase tracking-[0.16em]">
                    <Search size={14} /> Built for AI discovery
                  </span>
                  <span className="flex items-center gap-2 text-brand-accent text-xs font-bold uppercase tracking-[0.18em] group-hover:gap-3 transition-all">
                    Read Article <ArrowRight size={14} />
                  </span>
                </div>
              </article>
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {secondary.map((post, index) => (
              <Reveal key={post.title} delay={index * 0.08}>
                <BlogCard post={post} priority={index === 0} large />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 bg-brand-white2 overflow-hidden">
        <div className="absolute inset-0 grid-texture opacity-20" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <Reveal className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="section-label mb-4 justify-center flex">Latest Marketing Update Articles</p>
              <h2 className="text-4xl md:text-6xl font-black text-[#0D1117]">
                Built For <span className="text-grad-accent">Buyer Demand.</span>
              </h2>
            </div>
            <p className="max-w-xl text-[#0D1117]/45 leading-relaxed">
              Each article is written around a clear business question, strong point of view, and visual system ready for publishing.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {gridPosts.map((post, index) => (
              <Reveal key={post.title} delay={index * 0.05}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6 md:px-12">
          <Reveal className="glass rounded-3xl border-dim p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 overflow-hidden relative">
            <div className="absolute right-0 top-0 h-full w-1/2 bg-brand-accent/5 blur-3xl" />
            <div className="relative z-10">
              <p className="section-label mb-4 justify-center flex">Editorial Engine</p>
              <h2 className="text-3xl md:text-5xl font-black text-[#0D1117] mb-4">
                Turn marketing updates into ranking assets.
              </h2>
              <p className="text-[#0D1117]/45 max-w-2xl leading-relaxed">
                Use this page as a base for real article detail pages, author schema, internal linking, and lead magnets.
              </p>
            </div>
            <Link href="/book-consultation" className="btn-primary relative z-10 shrink-0">
              Plan Content System <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function BlogCard({
  post,
  priority = false,
  large = false,
}: {
  post: (typeof posts)[number];
  priority?: boolean;
  large?: boolean;
}) {
  return (
    <Link
      href="#"
      className={`group glass glow-accent-hover border-dim rounded-3xl overflow-hidden flex flex-col h-full ${
        large ? "md:min-h-[520px]" : ""
      }`}
    >
      <div className={`relative overflow-hidden ${large ? "h-72" : "h-56"}`}>
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority={priority}
          sizes={large ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF]/75 via-transparent to-transparent" />
        <div className="absolute left-5 top-5">
          <span className="tag">{post.category}</span>
        </div>
      </div>

      <article className="p-7 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-4 text-[0.65rem] text-[#0D1117]/30 uppercase tracking-widest mb-4">
          <span className="flex items-center gap-1.5">
            <Calendar size={11} /> {post.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={11} /> {post.readTime}
          </span>
        </div>
        <h3 className={`${large ? "text-3xl" : "text-xl"} font-black text-[#0D1117] leading-tight mb-4 group-hover:text-brand-accent transition-colors`}>
          {post.title}
        </h3>
        <p className="text-[#0D1117]/50 text-sm leading-relaxed mb-6 flex-1">{post.excerpt}</p>
        <p className="text-[#0D1117]/40 text-sm leading-relaxed mb-6 border-l border-brand-accent/30 pl-4">
          {post.insight}
        </p>
        <div className="flex items-center justify-between gap-4 border-t border-brand-offwhite/8 pt-5">
          <span className="flex items-center gap-1.5 text-[#0D1117]/30 text-[0.65rem] font-bold uppercase tracking-[0.14em]">
            <User size={11} /> {post.author}
          </span>
          <ArrowRight className="text-brand-accent transition-transform group-hover:translate-x-1" size={16} />
        </div>
      </article>
    </Link>
  );
}
