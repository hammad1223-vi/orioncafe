import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CartProvider } from "./context/CartContext";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

export type Page = "home" | "menu" | "about" | "gallery" | "contact";

const PAGE_META: Record<Page, string> = {
  home: "Orion Cafe — Artisan Coffee & Tea House",
  menu: "Menu — Orion Cafe",
  about: "Our Story — Orion Cafe",
  gallery: "Gallery — Orion Cafe",
  contact: "Visit Us — Orion Cafe",
};

function Site() {
  const [page, setPage] = useState<Page>("home");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 2100);
    return () => window.clearTimeout(t);
  }, []);

  const go = useCallback((p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  useEffect(() => {
    document.title = PAGE_META[page];
  }, [page]);

  useEffect(() => {
    document.body.classList.toggle("custom-cursor-active", !loading);
  }, [loading]);

  return (
    <div className="grain min-h-screen bg-cream font-sans text-espresso antialiased">
      <Cursor />
      <AnimatePresence>{loading && <Preloader key="preloader" />}</AnimatePresence>

      <Navbar page={page} go={go} />

      <AnimatePresence mode="wait">
        <motion.main
          key={page}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {page === "home" && <Home go={go} />}
          {page === "menu" && <Menu />}
          {page === "about" && <About />}
          {page === "gallery" && <Gallery />}
          {page === "contact" && <Contact />}
        </motion.main>
      </AnimatePresence>

      <Footer go={go} />
      <CartDrawer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Site />
    </CartProvider>
  );
}
