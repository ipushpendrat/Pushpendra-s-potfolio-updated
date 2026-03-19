import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Experience from "@/components/Experience";
import About from "@/components/About";
import { Mail, Linkedin, MapPin, Phone } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#121212]">
      {/* Sticky Canvas Section */}
      <ScrollyCanvas />
      
      {/* Parallax Text Overlay (Fixed) */}
      <Overlay />

      {/* Education, Expertise & Summary (About) */}
      <About />

      {/* Professional Journey (Experience) */}
      <Experience />

      {/* Footer / Contact */}
      <footer className="relative z-20 border-t border-white/5 bg-[#121212] px-6 py-24 md:px-12 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-bold text-white md:text-6xl">Let's connect.</h2>
              <p className="mt-6 max-w-md text-white/40">
                Focused on improving operational efficiency and institutional service delivery through technology.
              </p>
              <div className="mt-12 space-y-4">
                <a href="mailto:ipushpendrathakur@gmail.com" className="flex items-center gap-4 text-white/60 transition-colors hover:text-white">
                  <Mail className="h-5 w-5" />
                  <span>ipushpendrathakur@gmail.com</span>
                </a>
                <a href="tel:+971502827255" className="flex items-center gap-4 text-white/60 transition-colors hover:text-white">
                  <Phone className="h-5 w-5" />
                  <span>+971 50 282 7255</span>
                </a>
                <div className="flex items-center gap-4 text-white/60">
                  <MapPin className="h-5 w-5" />
                  <span>Dubai, UAE</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col justify-end lg:items-end">
              <div className="flex gap-8">
                <a href="https://linkedin.com/in/pushpendrathakur" target="_blank" rel="noopener noreferrer" className="text-sm font-bold uppercase tracking-widest text-white/40 transition-colors hover:text-white">
                  LinkedIn
                </a>
                <a href="#" className="text-sm font-bold uppercase tracking-widest text-white/40 transition-colors hover:text-white">
                  Resume
                </a>
              </div>
              <p className="mt-12 text-[10px] uppercase tracking-[0.4em] text-white/20">
                © 2026 Pushpendra Thakur. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
