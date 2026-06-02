import Link from "next/link";
import Image from "next/image";

const COL1 = [
  { name: "Performance Marketing", path: "/services" },
  { name: "Marketing Speed", path: "/ai-solutions" },
  { name: "Hyperlocal SEO Silos",  path: "/services" },
  { name: "Pricing",               path: "/pricing" },
];
const COL2 = [
  { name: "About Us",   path: "/about" },
  { name: "Careers",    path: "/careers" },
  { name: "Projects",   path: "/projects" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Contact",    path: "/contact" },
];
const COL3 = [
  { name: "The Lab Report",       path: "/blog" },
  { name: "Case Studies",         path: "/case-studies" },
  { name: "Whitepapers",          path: "/resources" },
  { name: "Free Growth Audit",        path: "/free-ai-audit" },
];

export function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-brand-accent/20 pt-20 pb-10 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-[-20%] right-[-5%] w-[40vw] h-[40vw] bg-brand-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 grid-texture opacity-20" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="pb-16 mb-12 border-b border-brand-offwhite/6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <Link href="/" className="relative mb-6 block h-12 w-[184px] group" aria-label="GoNex Labs home">
              <Image
                src="/brand/gonex-logo.png"
                alt="GoNex Labs"
                fill
                sizes="184px"
                className="object-contain"
              />
            </Link>
            <p className="text-brand-offwhite/45 text-lg md:text-2xl font-semibold leading-snug max-w-4xl lg:text-right">
              Evolving brands through digital marketing speed. Enterprise marketing, reimagined.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Brand */}
            <div>
            <div className="mt-6 flex gap-3">
              {["Li", "Tw", "Ig"].map((s) => (
                <div key={s} className="w-9 h-9 glass rounded-lg flex items-center justify-center text-xs font-bold text-brand-offwhite/40 hover:text-brand-accent hover:border-brand-accent/30 transition-all border-dim">
                  {s}
                </div>
              ))}
            </div>
          </div>

          {[
            { title: "Solutions", links: COL1 },
            { title: "Company",   links: COL2 },
            { title: "Resources", links: COL3 },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-brand-accent text-xs font-bold tracking-[0.15em] uppercase mb-6">
                {col.title}
              </h4>
              <ul className="space-y-4">
                {col.links.map((l) => (
                  <li key={l.name}>
                    <Link
                      href={l.path}
                      className="text-brand-offwhite/40 hover:text-brand-accent transition-colors text-sm"
                    >
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-offwhite/25 text-xs">
            &copy; {new Date().getFullYear()} GoNex Labs. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-brand-offwhite/25 hover:text-brand-accent transition-colors text-xs">
              Privacy Policy
            </Link>
            <Link href="#" className="text-brand-offwhite/25 hover:text-brand-accent transition-colors text-xs">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
