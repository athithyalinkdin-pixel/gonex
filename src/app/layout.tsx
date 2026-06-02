import type { Metadata } from "next";

import "./globals.css";

import { Header }        from "@/components/layout/header";
import { LoadingShield } from "@/components/layout/loading-shield";
import { Footer }        from "@/components/layout/footer";



export const metadata: Metadata = {
  title: {
    default: "GoNex Labs | Digital Marketing & Automation Agency",
    template: "%s | GoNex Labs",
  },
  description:
    "GoNex Labs engineers enterprise-grade marketing frameworks and custom n8n automation pipelines to scale your business with zero friction.",
  icons: {
    icon: [
      { url: "/brand/gonex-logomark.png", type: "image/png" },
    ],
    apple: [{ url: "/brand/gonex-logomark.png", type: "image/png" }],
  },
  openGraph: {
    title: "GoNex Labs | Digital Marketing & Automation Agency",
    description:
      "Evolving brands through digital marketing speed. Enterprise SEO, n8n workflows.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased bg-white text-[#0D1117]">
        <LoadingShield />

        <Header />
        <main className="relative z-10 pt-20 overflow-hidden">
          <div className="mx-auto w-full">
            {children}
          </div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
