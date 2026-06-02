"use client";
import { ParallaxVideoSection } from "@/components/ui/parallax-video";

export default function Contact() {
  return (
    <div className="bg-brand-white">
      <ParallaxVideoSection src="/video/vidmp_.mp4" opacity={0.25} heightVh={0} overlayClass="overlay-light" className="py-32 pt-40">
        <div className="container mx-auto px-6 md:px-12 max-w-2xl text-center">
          <p className="section-label mb-6 justify-center flex">Get In Touch</p>
          <h1 className="text-6xl font-black text-[#0D1117] mb-4 mx-auto text-center">Contact <span className="text-grad-accent">Us.</span></h1>
          <p className="text-[#0D1117]/50 mb-12 max-w-xl mx-auto">Our automated routing system will qualify your request and connect you with the right growth architect.</p>

          <form className="glass rounded-3xl p-8 md:p-12 glow-accent space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="section-label mb-2 block">First Name</label>
                <input type="text" placeholder="Alex" className="w-full bg-brand-offwhite/5 border border-brand-accent/15 rounded-xl px-5 py-4 text-[#0D1117] placeholder:text-[#0D1117]/25 focus:outline-none focus:border-brand-accent/50 transition-colors text-sm" />
              </div>
              <div>
                <label className="section-label mb-2 block">Last Name</label>
                <input type="text" placeholder="Mercer" className="w-full bg-brand-offwhite/5 border border-brand-accent/15 rounded-xl px-5 py-4 text-[#0D1117] placeholder:text-[#0D1117]/25 focus:outline-none focus:border-brand-accent/50 transition-colors text-sm" />
              </div>
            </div>
            <div>
              <label className="section-label mb-2 block">Corporate Email</label>
              <input type="email" placeholder="alex@company.com" className="w-full bg-brand-offwhite/5 border border-brand-accent/15 rounded-xl px-5 py-4 text-[#0D1117] placeholder:text-[#0D1117]/25 focus:outline-none focus:border-brand-accent/50 transition-colors text-sm" />
            </div>
            <div>
              <label className="section-label mb-2 block">How can we scale your operations?</label>
              <textarea rows={5} placeholder="Describe your goals and current friction points…" className="w-full bg-brand-offwhite/5 border border-brand-accent/15 rounded-xl px-5 py-4 text-[#0D1117] placeholder:text-[#0D1117]/25 focus:outline-none focus:border-brand-accent/50 transition-colors resize-none text-sm" />
            </div>
            <button type="button" className="btn-primary w-full justify-center text-base py-5 rounded-xl">
              Send Transmission
            </button>
          </form>
        </div>
      </ParallaxVideoSection>
    </div>
  );
}
