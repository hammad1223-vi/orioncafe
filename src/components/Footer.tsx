import { ArrowUpRight, AtSign, Camera, Clock, Coffee, MapPin, Phone, Play } from "lucide-react";
import type { Page } from "../App";

export default function Footer({ go }: { go: (p: Page) => void }) {
  return (
    <footer className="relative overflow-hidden bg-espresso-2 text-cream">
      {/* Giant word */}
      <div className="pointer-events-none select-none px-4 pt-14 text-center">
        <p className="font-display text-[13vw] leading-[0.85] text-cream/[0.06] italic whitespace-nowrap">
          Orion Cafe
        </p>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-10 pt-4 md:grid-cols-2 lg:grid-cols-4 md:px-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-cream text-espresso">
              <Coffee size={20} />
            </span>
            <span className="font-display text-2xl">Orion <span className="italic text-caramel-2">Cafe</span></span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
            An artisan coffee & tea house roasting small-batch beans and steeping rare leaves since 2016.
          </p>
          <div className="mt-5 flex gap-3">
            {[Camera, AtSign, Play].map((Icon, i) => (
              <a
                key={i}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 transition-all hover:-translate-y-1 hover:border-caramel hover:bg-caramel"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-caramel-2">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm text-cream/70">
            {([["home", "Home"], ["menu", "Menu"], ["about", "Our Story"], ["gallery", "Gallery"], ["contact", "Visit Us"]] as [Page, string][]).map(([p, label]) => (
              <li key={p}>
                <button onClick={() => go(p)} className="group flex items-center gap-1 transition-colors hover:text-caramel-2">
                  {label}
                  <ArrowUpRight size={14} className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-caramel-2">Opening Hours</h4>
          <ul className="mt-5 space-y-3 text-sm text-cream/70">
            <li className="flex items-center gap-2"><Clock size={15} className="text-caramel" /> Mon – Fri · 7:00 – 20:00</li>
            <li className="flex items-center gap-2"><Clock size={15} className="text-caramel" /> Saturday · 8:00 – 22:00</li>
            <li className="flex items-center gap-2"><Clock size={15} className="text-caramel" /> Sunday · 8:00 – 18:00</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-caramel-2">Find Us</h4>
          <ul className="mt-5 space-y-3 text-sm text-cream/70">
            <li className="flex items-start gap-2"><MapPin size={15} className="mt-0.5 shrink-0 text-caramel" /> 42 Roastery Lane, Old Town District</li>
            <li className="flex items-center gap-2"><Phone size={15} className="text-caramel" /> +1 (555) 042-2024</li>
          </ul>
          <button
            onClick={() => go("contact")}
            className="mt-6 rounded-full bg-caramel px-5 py-2.5 text-sm font-semibold text-cream transition-all hover:scale-105 hover:bg-caramel-2"
          >
            Get Directions
          </button>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-cream/40 md:flex-row md:px-10">
          <p>© {new Date().getFullYear()} Orion Cafe. Brewed with love.</p>
          <p>Photos via Pexels · Crafted with React & Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
