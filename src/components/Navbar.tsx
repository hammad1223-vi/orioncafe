import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Coffee, Menu as MenuIcon, ShoppingBag, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import type { Page } from "../App";

const LINKS: { id: Page; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "menu", label: "Menu" },
  { id: "about", label: "About" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ page, go }: { page: Page; go: (p: Page) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, setOpen: setCartOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [page]);

  const dark = page === "home" && !scrolled;

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          scrolled ? "bg-cream/85 backdrop-blur-xl shadow-[0_8px_40px_rgba(36,24,17,0.08)]" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          {/* Logo */}
          <button onClick={() => go("home")} className="group flex items-center gap-2.5" data-cursor>
            <span className={`grid h-10 w-10 place-items-center rounded-full transition-colors ${dark ? "bg-cream text-espresso" : "bg-espresso text-cream"}`}>
              <Coffee size={20} className="transition-transform duration-500 group-hover:-rotate-12" />
            </span>
            <span className={`font-display text-xl leading-none md:text-2xl ${dark ? "text-cream" : "text-espresso"}`}>
              Orion <span className="italic text-caramel">Cafe</span>
            </span>
          </button>

          {/* Desktop links */}
          <nav className={`hidden items-center gap-8 text-sm font-medium uppercase tracking-[0.14em] lg:flex ${dark ? "text-cream/90" : "text-espresso"}`}>
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`link-sweep py-1 transition-colors hover:text-caramel ${page === l.id ? "active text-caramel" : ""}`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className={`relative grid h-11 w-11 place-items-center rounded-full transition-all hover:scale-105 ${dark ? "bg-cream/15 text-cream backdrop-blur" : "bg-espresso text-cream"}`}
              aria-label="Open cart"
            >
              <ShoppingBag size={19} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-caramel px-1 text-[11px] font-bold text-cream"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* CTA */}
            <button
              onClick={() => go("menu")}
              className={`hidden rounded-full px-5 py-2.5 text-sm font-semibold transition-all hover:scale-105 md:block ${
                dark ? "bg-caramel text-cream hover:bg-caramel-2" : "bg-espresso text-cream hover:bg-caramel"
              }`}
            >
              Order Now
            </button>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen(!open)}
              className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${dark ? "bg-cream/15 text-cream backdrop-blur" : "bg-espresso text-cream"}`}
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-20 z-[99] rounded-3xl bg-espresso p-6 shadow-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {LINKS.map((l, i) => (
                <motion.button
                  key={l.id}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i }}
                  onClick={() => go(l.id)}
                  className={`rounded-2xl px-4 py-3 text-left font-display text-2xl transition-colors ${
                    page === l.id ? "bg-caramel/20 text-caramel-2" : "text-cream hover:bg-cream/10"
                  }`}
                >
                  {l.label}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
