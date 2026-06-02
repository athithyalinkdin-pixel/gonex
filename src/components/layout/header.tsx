"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV = [
  { name: "Home",         path: "/" },
  { name: "Services",     path: "/services" },
  { name: "Marketing Speed", path: "/ai-solutions" },
  { name: "Projects",     path: "/projects" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Blog",         path: "/blog" },
  { name: "Pricing",      path: "/pricing" },
  { name: "About",        path: "/about" },
];

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 60));

  return (
    <>
      <motion.header
        animate={{
          backgroundColor: scrolled ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.58)",
          borderBottomColor: scrolled ? "rgba(229,231,235,0.8)" : "rgba(229,231,235,0.4)",
          backdropFilter: scrolled ? "blur(28px) saturate(180%)" : "blur(18px) saturate(140%)",
          paddingTop: scrolled ? "0.75rem" : "1.5rem",
          paddingBottom: scrolled ? "0.75rem" : "1.5rem",
        }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed inset-x-0 top-0 z-50 border-b"
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group" aria-label="GoNex Labs home">
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.4 }}
              className="relative h-10 w-[154px] md:h-12 md:w-[184px]"
            >
              <Image
                src="/brand/gonex-logo.png"
                alt="GoNex Labs"
                fill
                priority
                sizes="(min-width: 768px) 184px, 154px"
                className="object-contain"
              />
            </motion.div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-6">
            {NAV.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className="text-[0.85rem] font-medium text-[#1F2937]/70 hover:text-[#16A34A] transition-colors duration-200 relative group"
              >
                {link.name}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#16A34A] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex gap-3">
            <Link href="/free-ai-audit" className="btn-ghost text-sm py-2.5 px-5">
              Free Growth Audit
            </Link>
            <Link href="/book-consultation" className="btn-primary text-sm py-2.5 px-5">
              Book Strategy Call
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden relative z-50 text-[#0D1117] p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="drawer"
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="fixed inset-0 z-40 flex flex-col pt-28 px-8 bg-white/95 backdrop-blur-3xl"
          >
            {/* Grid texture */}
            <div className="absolute inset-0 grid-texture opacity-30 pointer-events-none" />
            <div className="absolute bottom-8 right-6 h-40 w-40 opacity-10 pointer-events-none">
              <Image
                src="/brand/gonex-logomark.png"
                alt=""
                fill
                sizes="160px"
                className="object-contain"
              />
            </div>

            <nav className="flex flex-col gap-1 relative z-10">
              {NAV.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <Link
                    href={link.path}
                    onClick={() => setMenuOpen(false)}
                    className="block text-3xl font-extrabold text-[#0D1117]/80 hover:text-[#16A34A] transition-colors py-3 border-b border-[#F5F7F9]"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex flex-col gap-4"
              >
                <Link
                  href="/book-consultation"
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary justify-center text-base py-4"
                >
                  Book Strategy Call
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
