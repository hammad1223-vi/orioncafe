import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Leaf, Plus, Quote, Star } from "lucide-react";
import { MENU_ITEMS } from "../data/menu";
import { useCart } from "../context/CartContext";
import { Reveal, SplitWords } from "../components/Reveal";
import type { Page } from "../App";

const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940`;

const HERO_IMGS = [px(19252265), px(4390022), px(30267628)];

const TESTIMONIALS = [
  { name: "Elena Voss", role: "Food critic, The Morning Post", text: "The Velvet Latte at Orion Cafe is the single best cup of coffee I have had in a decade. The foam alone is a work of art." },
  { name: "David Chen", role: "Regular since 2018", text: "I come here every morning before work. The baristas know my order, my name, and exactly how I like my flat white. It feels like home." },
  { name: "Amara Diallo", role: "Tea enthusiast", text: "Their blooming tea ceremony is pure theatre. Watching the flower open in the glass pot while the aroma fills the room — unforgettable." },
  { name: "Tomás Rivera", role: "Travel blogger", text: "I've visited 200+ cafes across 40 countries. Orion Cafe ranks in my top three, without question. The croissants are dangerous." },
];

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const dur = 1800;
        const tick = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Home({ go }: { go: (p: Page) => void }) {
  const { add, setOpen } = useCart();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yImg1 = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yImg2 = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [tIndex, setTIndex] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTIndex((i) => (i + 1) % TESTIMONIALS.length), 5200);
    return () => window.clearInterval(id);
  }, []);

  const featured = MENU_ITEMS.filter((i) => ["c5", "t5", "c1", "t9"].includes(i.id));

  return (
    <div className="overflow-x-clip">
      {/* ── HERO ─────────────────────────────────────────── */}
      <section ref={heroRef} className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-espresso-2 text-cream">
        {/* ambient glow */}
        <div className="pointer-events-none absolute -left-40 top-1/4 h-[480px] w-[480px] rounded-full bg-caramel/20 blur-[140px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-clay/15 blur-[130px]" />

        {/* floating parallax images */}
        <motion.div style={{ y: yImg1 }} className="absolute right-[6%] top-[16%] hidden w-56 rotate-6 lg:block xl:w-72">
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: 12 }}
            animate={{ opacity: 1, y: 0, rotate: 6 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-[2rem] shadow-2xl shadow-black/50"
          >
            <img src={HERO_IMGS[0]} alt="Velvet latte art" className="img-warm aspect-[3/4] w-full object-cover" />
          </motion.div>
        </motion.div>
        <motion.div style={{ y: yImg2 }} className="absolute right-[24%] top-[46%] hidden w-44 -rotate-6 lg:block xl:w-56">
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: -12 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ duration: 1.1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-[2rem] shadow-2xl shadow-black/50"
          >
            <img src={HERO_IMGS[1]} alt="Jade green tea" className="img-warm aspect-[3/4] w-full object-cover" />
          </motion.div>
        </motion.div>

        {/* rotating badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, type: "spring", stiffness: 200, damping: 16 }}
          className="absolute left-[8%] top-[22%] hidden md:block"
        >
          <div className="relative h-28 w-28">
            <svg viewBox="0 0 100 100" className="animate-spin-slow h-full w-full">
              <defs>
                <path id="circ" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
              </defs>
              <text className="fill-cream/80 text-[9.5px] uppercase tracking-[0.22em]">
                <textPath href="#circ">Freshly roasted · Small batch · Est. 2016 ·</textPath>
              </text>
            </svg>
            <span className="absolute inset-0 grid place-items-center">
              <Leaf size={22} className="text-caramel-2" />
            </span>
          </div>
        </motion.div>

        {/* headline */}
        <motion.div style={{ y: yText, opacity }} className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-40 md:px-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.4em] text-caramel-2"
          >
            <span className="h-px w-10 bg-caramel-2" /> Artisan Coffee & Tea House
          </motion.p>
          <h1 className="font-display text-[15vw] leading-[0.92] sm:text-[11vw] lg:text-[8.5rem]">
            <SplitWords text="Where every" />
            <br />
            <span className="italic text-caramel-2">
              <SplitWords text="cup tells" />
            </span>{" "}
            <SplitWords text="a story" />
          </h1>

          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="max-w-md text-base leading-relaxed text-cream/70 md:text-lg"
            >
              Small-batch roasts, rare-leaf teas and croissants baked at dawn — crafted slowly, served warmly, in the heart of Old Town.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.8 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => go("menu")}
                className="group flex items-center gap-2 rounded-full bg-caramel px-7 py-4 font-semibold text-cream transition-all hover:scale-105 hover:bg-caramel-2"
              >
                Explore the Menu
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => go("about")}
                className="rounded-full border border-cream/30 px-7 py-4 font-semibold transition-all hover:border-cream hover:bg-cream hover:text-espresso"
              >
                Our Story
              </button>
            </motion.div>
          </div>

          {/* scroll cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="mt-14 flex items-center gap-3 text-cream/50"
          >
            <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
              <ArrowDown size={16} />
            </motion.span>
            <span className="text-[11px] uppercase tracking-[0.35em]">Scroll to taste</span>
          </motion.div>
        </motion.div>
      </section>

      {/* ── MARQUEE ──────────────────────────────────────── */}
      <div className="overflow-hidden border-y border-espresso/10 bg-cream-2 py-4">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex items-center gap-8">
              {["Single-Origin Beans", "Rare Leaf Teas", "Baked at Dawn", "Small-Batch Roasted", "Hand-Poured Art", "Est. 2016"].map((t) => (
                <span key={t} className="flex items-center gap-8 font-display text-xl italic text-espresso/80">
                  {t}
                  <span className="h-2 w-2 rounded-full bg-caramel" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURED DRINKS ──────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.4em] text-caramel">
                <span className="h-px w-10 bg-caramel" /> House Favourites
              </p>
            </Reveal>
            <h2 className="font-display text-4xl leading-tight md:text-6xl">
              <SplitWords text="The cups everyone" /> <span className="italic text-caramel"><SplitWords text="talks about" /></span>
            </h2>
          </div>
          <Reveal delay={0.15}>
            <button onClick={() => go("menu")} className="group flex items-center gap-2 font-semibold text-espresso transition-colors hover:text-caramel">
              View full menu
              <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </Reveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative overflow-hidden rounded-[1.75rem] bg-espresso-2 text-cream"
                data-cursor
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="img-warm h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-2 via-espresso-2/25 to-transparent" />
                  {item.tag && (
                    <span className="absolute left-4 top-4 rounded-full bg-caramel px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cream">
                      {item.tag}
                    </span>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="mb-1 flex items-center gap-1 text-caramel-2">
                      <Star size={13} className="fill-caramel-2" />
                      <span className="text-xs font-semibold">{item.rating.toFixed(1)}</span>
                    </div>
                    <h3 className="font-display text-2xl leading-tight">{item.name}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-cream/65">{item.desc}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-display text-2xl text-caramel-2">${item.price.toFixed(2)}</span>
                      <button
                        onClick={() => { add(item); setOpen(true); }}
                        className="flex items-center gap-1.5 rounded-full bg-cream px-4 py-2 text-sm font-bold text-espresso transition-all hover:scale-105 hover:bg-caramel hover:text-cream"
                      >
                        <Plus size={15} /> Add
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── ABOUT TEASER + STATS ─────────────────────────── */}
      <section className="relative overflow-hidden bg-espresso-2 py-24 text-cream md:py-32">
        <div className="pointer-events-none absolute right-0 top-0 h-[380px] w-[380px] rounded-full bg-caramel/15 blur-[120px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:px-10 lg:grid-cols-2">
          <div className="relative">
            <Reveal>
              <div className="overflow-hidden rounded-[2.5rem]">
                <motion.img
                  src={px(30267627)}
                  alt="Barista pouring with gooseneck kettle"
                  className="img-warm aspect-[4/5] w-full object-cover"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </Reveal>
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -4 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 16 }}
              className="absolute -bottom-8 -right-4 w-44 overflow-hidden rounded-[1.75rem] border-4 border-espresso-2 shadow-2xl md:-right-8 md:w-56"
            >
              <img src={px(8329936)} alt="Blooming tea" className="img-warm aspect-square w-full object-cover" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
              className="absolute -left-3 top-8 rounded-full bg-caramel px-5 py-2.5 font-display text-lg italic shadow-xl md:-left-6"
            >
              Since 2016
            </motion.div>
          </div>

          <div>
            <Reveal>
              <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.4em] text-caramel-2">
                <span className="h-px w-10 bg-caramel-2" /> Our Craft
              </p>
            </Reveal>
            <h2 className="font-display text-4xl leading-tight md:text-6xl">
              <SplitWords text="Slow mornings," /> <span className="italic text-caramel-2"><SplitWords text="honest coffee" /></span>
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-lg leading-relaxed text-cream/65">
                We roast in 12kg batches every Tuesday, steep rare leaves at exact temperatures, and laminate our croissant dough over three days. No shortcuts — just patience, fire and oak.
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-cream/10 pt-10">
              {[
                { v: 9, s: "+", label: "Years brewing" },
                { v: 48, s: "k", label: "Cups poured" },
                { v: 12, s: "", label: "Origin farms" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display text-4xl text-caramel-2 md:text-5xl">
                    <Counter to={s.v} suffix={s.s} />
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-cream/50">{s.label}</p>
                </div>
              ))}
            </div>

            <Reveal delay={0.25}>
              <button
                onClick={() => go("about")}
                className="group mt-10 flex items-center gap-2 rounded-full border border-cream/30 px-7 py-3.5 font-semibold transition-all hover:border-caramel hover:bg-caramel"
              >
                Read our story
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CRAFT STEPS ──────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <Reveal className="mb-14 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.4em] text-caramel">From bean to cup</p>
          <h2 className="font-display text-4xl md:text-6xl">
            Three acts of <span className="italic text-caramel">patience</span>
          </h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { n: "01", title: "Roast", img: px(31272464), text: "Single-origin lots roasted in-house every week — never more than 7 days from roast to cup." },
            { n: "02", title: "Steep & Pour", img: px(30267628), text: "Water at 92°C for coffee, 80°C for green tea. Every pour timed, every leaf weighed." },
            { n: "03", title: "Serve", img: px(19252265), text: "Hand-poured art, warm ceramic, and a smile. The last 10% is always the human touch." },
          ].map((step, i) => (
            <Reveal key={step.n} delay={i * 0.12}>
              <div className="group relative overflow-hidden rounded-[2rem] bg-cream-2" data-cursor>
                <div className="overflow-hidden">
                  <img src={step.img} alt={step.title} className="img-warm aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-108" />
                </div>
                <div className="p-7">
                  <span className="font-display text-5xl italic text-caramel/40 transition-colors group-hover:text-caramel">{step.n}</span>
                  <h3 className="mt-2 font-display text-3xl">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-espresso/65">{step.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section className="relative overflow-hidden bg-cream-2 py-24 md:py-32">
        <Quote size={220} className="pointer-events-none absolute -right-10 -top-10 rotate-12 text-espresso/[0.05]" />
        <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
          <Reveal>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.4em] text-caramel">Kind words</p>
          </Reveal>
          <div className="relative min-h-[240px] md:min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={tIndex}
                initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -30, filter: "blur(6px)" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-display text-2xl leading-snug md:text-4xl">“{TESTIMONIALS[tIndex].text}”</p>
                <footer className="mt-8">
                  <p className="font-semibold">{TESTIMONIALS[tIndex].name}</p>
                  <p className="text-sm text-espresso/55">{TESTIMONIALS[tIndex].role}</p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
          <div className="mt-8 flex justify-center gap-2.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setTIndex(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={`h-2.5 rounded-full transition-all duration-500 ${i === tIndex ? "w-10 bg-caramel" : "w-2.5 bg-espresso/20 hover:bg-espresso/40"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <img src={px(39047893)} alt="Orion Cafe cafe interior" className="img-warm absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-espresso-2/75" />
        <div className="relative mx-auto max-w-5xl px-6 py-28 text-center text-cream md:py-36">
          <Reveal>
            <h2 className="font-display text-4xl leading-tight md:text-6xl">
              Your table is <span className="italic text-caramel-2">waiting</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-cream/70">
              Come for the coffee, stay for the quiet. Walk-ins welcome — or reserve a window seat for the golden hour.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <button onClick={() => go("contact")} className="rounded-full bg-caramel px-8 py-4 font-semibold transition-all hover:scale-105 hover:bg-caramel-2">
                Visit Us Today
              </button>
              <button onClick={() => go("gallery")} className="rounded-full border border-cream/40 px-8 py-4 font-semibold transition-all hover:bg-cream hover:text-espresso">
                See the Gallery
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
