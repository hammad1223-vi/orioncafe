import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Coffee, Croissant, Flame, Leaf, Plus, Search, Sparkles, Star } from "lucide-react";
import { MENU_ITEMS, type Category, type MenuItem } from "../data/menu";
import { useCart } from "../context/CartContext";
import { Reveal, SplitWords } from "../components/Reveal";

const TABS: { id: Category | "all"; label: string; icon: typeof Coffee }[] = [
  { id: "all", label: "Everything", icon: Sparkles },
  { id: "coffee", label: "Coffee", icon: Coffee },
  { id: "tea", label: "Tea", icon: Leaf },
  { id: "pastries", label: "Pastries", icon: Croissant },
  { id: "specials", label: "Specials", icon: Flame },
];

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const { add, lastAdded, setOpen } = useCart();
  const added = lastAdded === item.id;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.25 } }}
      transition={{ duration: 0.55, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-white/60 shadow-[0_10px_40px_rgba(36,24,17,0.06)] ring-1 ring-espresso/5 transition-shadow hover:shadow-[0_24px_60px_rgba(36,24,17,0.14)]"
      data-cursor
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.img}
          alt={item.name}
          loading="lazy"
          className="img-warm h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-2/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {item.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-caramel px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cream shadow-lg">
            {item.tag}
          </span>
        )}
        <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-cream/90 px-2.5 py-1 text-xs font-bold text-espresso backdrop-blur">
          <Star size={12} className="fill-caramel text-caramel" /> {item.rating.toFixed(1)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[1.35rem] leading-tight">{item.name}</h3>
          <span className="shrink-0 font-display text-xl text-caramel">${item.price.toFixed(2)}</span>
        </div>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-espresso/60">{item.desc}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-espresso/40">{item.kcal} kcal</span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => { add(item); window.setTimeout(() => setOpen(true), 450); }}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition-all ${
              added ? "bg-sage text-cream" : "bg-espresso text-cream hover:bg-caramel"
            }`}
          >
            {added ? <Check size={15} /> : <Plus size={15} />}
            {added ? "Added" : "Add to Order"}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Menu() {
  const [tab, setTab] = useState<Category | "all">("all");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    return MENU_ITEMS.filter((i) => {
      const inTab = tab === "all" || i.category === tab;
      const inQuery = i.name.toLowerCase().includes(query.toLowerCase()) || i.desc.toLowerCase().includes(query.toLowerCase());
      return inTab && inQuery;
    });
  }, [tab, query]);

  return (
    <div className="min-h-screen bg-cream pt-32 md:pt-40">
      {/* Header */}
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.4em] text-caramel">
            <span className="h-px w-10 bg-caramel" /> The Menu
          </p>
        </Reveal>
        <h1 className="font-display text-5xl leading-[0.95] md:text-7xl">
          <SplitWords text="Coffee, tea &" /> <span className="italic text-caramel"><SplitWords text="everything warm" /></span>
        </h1>
        <Reveal delay={0.15}>
          <p className="mt-5 max-w-xl leading-relaxed text-espresso/60">
            Every drink is made to order. Oat, almond or soy milk at no extra charge — because good coffee shouldn't have fine print.
          </p>
        </Reveal>

        {/* Search + tabs */}
        <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2.5">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  tab === id ? "text-cream" : "bg-cream-2 text-espresso hover:bg-cream-3"
                }`}
              >
                {tab === id && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-full bg-espresso"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <Icon size={16} className="relative z-10" />
                <span className="relative z-10">{label}</span>
              </button>
            ))}
          </div>

          <div className="relative">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-espresso/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the menu…"
              className="w-full rounded-full border border-espresso/10 bg-white/70 py-3 pl-11 pr-5 text-sm outline-none transition-all placeholder:text-espresso/40 focus:border-caramel focus:ring-4 focus:ring-caramel/15 lg:w-72"
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="mx-auto max-w-7xl px-6 pb-28 pt-10 md:px-10">
        {items.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-24 text-center">
            <p className="font-display text-3xl">Nothing in the pot…</p>
            <p className="mt-2 text-espresso/55">Try a different search or category.</p>
          </motion.div>
        ) : (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {items.map((item, i) => (
                <MenuCard key={item.id} item={item} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
