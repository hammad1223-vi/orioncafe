import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Award, Bean, HeartHandshake, Leaf, Recycle, Users } from "lucide-react";
import { TEAM } from "../data/menu";
import { Reveal, SplitWords } from "../components/Reveal";

const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940`;

const TIMELINE = [
  { year: "2016", title: "A garage, a roaster, a dream", text: "Marco buys a second-hand 12kg roaster and starts selling beans from a garage in Old Town. The queue forms before the sign goes up." },
  { year: "2018", title: "The first Orion Cafe opens", text: "A 40-seat corner cafe with reclaimed oak counters and a single espresso machine. Maya joins as head barista." },
  { year: "2020", title: "The tea room arrives", text: "Jonas opens our rare-leaf tea room — 60 loose-leaf varieties, gongfu ceremonies on weekends, and a blooming-tea ritual." },
  { year: "2023", title: "Roastery of the Year", text: "Our Yirgacheffe lot wins Best Single Origin at the National Coffee Awards. Priya's croissants sell out by 9 AM daily." },
  { year: "2026", title: "Today", text: "Three cafes, twelve partner farms, and one promise: every cup made slowly, served warmly, remembered fondly." },
];

const VALUES = [
  { icon: Bean, title: "Radically fresh", text: "Beans roasted weekly, never warehoused. If it's older than 7 days, it doesn't go in your cup." },
  { icon: Leaf, title: "Honest sourcing", text: "We pay 2× commodity price and visit our farms every harvest. Names on the bag, stories in the cup." },
  { icon: Recycle, title: "Gentle footprint", text: "Compostable cups, spent grounds to local gardens, and solar on every roof we own." },
  { icon: HeartHandshake, title: "Community first", text: "Free coffee for neighbours in need, open-mic Thursdays, and a wall of regulars' Polaroids." },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yA = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yB = useTransform(scrollYProgress, [0, 1], [120, -40]);

  return (
    <div className="min-h-screen bg-cream pt-32 md:pt-40" ref={ref}>
      {/* Header */}
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.4em] text-caramel">
            <span className="h-px w-10 bg-caramel" /> Our Story
          </p>
        </Reveal>
        <h1 className="max-w-4xl font-display text-5xl leading-[0.98] md:text-7xl">
          <SplitWords text="Born from fire," /> <span className="italic text-caramel"><SplitWords text="raised on patience" /></span>
        </h1>
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-espresso/60">
            Orion Cafe began with a second-hand roaster and a stubborn belief: that a cafe could be both a craft workshop and a living room. Ten years on, we still roast every Tuesday — and still argue about the perfect pour.
          </p>
        </Reveal>
      </div>

      {/* Parallax collage */}
      <div className="mx-auto mt-16 grid max-w-7xl grid-cols-12 gap-4 px-6 md:px-10">
        <motion.div style={{ y: yA }} className="col-span-7 overflow-hidden rounded-[2rem]">
          <img src={px(39047893)} alt="Cafe interior" className="img-warm aspect-[16/10] w-full object-cover" />
        </motion.div>
        <motion.div style={{ y: yB }} className="col-span-5 overflow-hidden rounded-[2rem]">
          <img src={px(30267628)} alt="Barista at work" className="img-warm aspect-[4/5] h-full w-full object-cover" />
        </motion.div>
        <motion.div style={{ y: yA }} className="col-span-5 overflow-hidden rounded-[2rem]">
          <img src={px(8329305)} alt="Herbal tea" className="img-warm aspect-[4/3] w-full object-cover" />
        </motion.div>
        <motion.div style={{ y: yB }} className="col-span-7 overflow-hidden rounded-[2rem]">
          <img src={px(11789691)} alt="Pouring coffee" className="img-warm aspect-[16/9] w-full object-cover" />
        </motion.div>
      </div>

      {/* Timeline */}
      <section className="mx-auto max-w-5xl px-6 py-28 md:px-10">
        <Reveal className="mb-16 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.4em] text-caramel">The journey</p>
          <h2 className="font-display text-4xl md:text-6xl">A decade of <span className="italic text-caramel">steam & stories</span></h2>
        </Reveal>
        <div className="relative">
          <div className="absolute left-[19px] top-0 h-full w-px bg-espresso/15 md:left-1/2" />
          {TIMELINE.map((t, i) => (
            <Reveal key={t.year} delay={0.05}>
              <div className={`relative mb-12 flex md:w-1/2 ${i % 2 === 0 ? "md:pr-14" : "md:ml-auto md:pl-14"}`}>
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className={`absolute top-2 grid h-10 w-10 place-items-center rounded-full bg-caramel font-display text-sm font-bold text-cream shadow-lg ${
                    i % 2 === 0 ? "left-0 md:-right-5 md:left-auto" : "left-0 md:-left-5"
                  }`}
                >
                  {i + 1}
                </motion.span>
                <div className="ml-16 rounded-[1.5rem] bg-white/60 p-6 shadow-sm ring-1 ring-espresso/5 transition-shadow hover:shadow-xl md:ml-0">
                  <p className="font-display text-3xl italic text-caramel">{t.year}</p>
                  <h3 className="mt-1 font-display text-2xl">{t.title}</h3>
                  <p className="mt-2 leading-relaxed text-espresso/60">{t.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-espresso-2 py-24 text-cream md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal className="mb-14">
            <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.4em] text-caramel-2">
              <span className="h-px w-10 bg-caramel-2" /> What we stand for
            </p>
            <h2 className="font-display text-4xl md:text-6xl">Four promises in <span className="italic text-caramel-2">every cup</span></h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8, rotate: -1 }}
                  className="group h-full rounded-[1.75rem] border border-cream/10 bg-cream/[0.04] p-7 transition-colors hover:border-caramel/50 hover:bg-caramel/10"
                  data-cursor
                >
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-caramel/20 text-caramel-2 transition-all group-hover:scale-110 group-hover:bg-caramel group-hover:text-cream">
                    <v.icon size={26} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/60">{v.text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-14 flex flex-col items-center gap-4 rounded-[2rem] border border-caramel/30 bg-gradient-to-r from-caramel/15 via-transparent to-caramel/15 p-8 text-center md:flex-row md:text-left">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-caramel text-cream">
                <Award size={30} />
              </span>
              <div>
                <h3 className="font-display text-2xl md:text-3xl">Roastery of the Year — National Coffee Awards 2023</h3>
                <p className="mt-1 text-cream/60">And a James Beard shortlist nod for our tea ceremony program in 2025.</p>
              </div>
              <span className="ml-auto hidden items-center gap-2 text-sm text-caramel-2 md:flex">
                <Users size={16} /> 40+ humans, one family
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <Reveal className="mb-14 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.4em] text-caramel">The people</p>
          <h2 className="font-display text-4xl md:text-6xl">Hands behind the <span className="italic text-caramel">craft</span></h2>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1}>
              <motion.div whileHover={{ y: -8 }} className="group" data-cursor>
                <div className="overflow-hidden rounded-[1.75rem]">
                  <img src={m.img} alt={m.name} className="img-warm aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-108" />
                </div>
                <h3 className="mt-4 font-display text-2xl">{m.name}</h3>
                <p className="text-sm font-semibold uppercase tracking-wider text-caramel">{m.role}</p>
                <p className="mt-1.5 font-display italic text-espresso/55">“{m.quote}”</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
