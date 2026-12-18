import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { Reveal, SplitWords } from "../components/Reveal";

const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940`;

const INFO = [
  { icon: MapPin, title: "Visit us", lines: ["42 Roastery Lane", "Old Town District", "Open daily"] },
  { icon: Clock, title: "Hours", lines: ["Mon – Fri · 7:00 – 20:00", "Saturday · 8:00 – 22:00", "Sunday · 8:00 – 18:00"] },
  { icon: Phone, title: "Call us", lines: ["+1 (555) 042-2024", "For catering & events", "We answer fast"] },
  { icon: Mail, title: "Write us", lines: ["hello@orioncafe.cafe", "Wholesale: beans@orioncafe.cafe", "Reply within a day"] },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "General", message: "" });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    window.setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", subject: "General", message: "" });
    }, 3200);
  };

  return (
    <div className="min-h-screen bg-cream pt-32 md:pt-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.4em] text-caramel">
            <span className="h-px w-10 bg-caramel" /> Contact
          </p>
        </Reveal>
        <h1 className="font-display text-5xl leading-[0.95] md:text-7xl">
          <SplitWords text="Come say" /> <span className="italic text-caramel"><SplitWords text="hello" /></span>
        </h1>
        <Reveal delay={0.15}>
          <p className="mt-5 max-w-xl leading-relaxed text-espresso/60">
            Book a table, plan an event, or just tell us about your favourite cup. We read everything — usually with a latte in hand.
          </p>
        </Reveal>

        {/* Info cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INFO.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group h-full rounded-[1.5rem] bg-white/60 p-6 ring-1 ring-espresso/5 transition-shadow hover:shadow-xl"
                data-cursor
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-espresso text-cream transition-colors group-hover:bg-caramel">
                  <c.icon size={22} />
                </span>
                <h3 className="mt-4 font-display text-2xl">{c.title}</h3>
                {c.lines.map((l) => (
                  <p key={l} className="mt-1 text-sm text-espresso/60">{l}</p>
                ))}
              </motion.div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-8 pb-28 lg:grid-cols-5">
          {/* Form */}
          <Reveal className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-[2rem] bg-espresso-2 p-7 text-cream md:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-caramel/20 blur-[80px]" />
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 15, delay: 0.1 }}
                    >
                      <CheckCircle2 size={80} className="text-sage" />
                    </motion.div>
                    <h3 className="mt-5 font-display text-4xl">Message sent!</h3>
                    <p className="mt-2 max-w-sm text-cream/60">
                      Thanks, {form.name.split(" ")[0] || "friend"}. We'll get back to you within one business day — probably faster.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={submit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="relative"
                  >
                    <h3 className="font-display text-3xl">Send a message</h3>
                    <div className="mt-7 grid gap-4 sm:grid-cols-2">
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full rounded-2xl border border-cream/15 bg-cream/5 px-5 py-3.5 text-sm text-cream outline-none transition-all placeholder:text-cream/35 focus:border-caramel-2 focus:ring-4 focus:ring-caramel/20"
                      />
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="Email address"
                        className="w-full rounded-2xl border border-cream/15 bg-cream/5 px-5 py-3.5 text-sm text-cream outline-none transition-all placeholder:text-cream/35 focus:border-caramel-2 focus:ring-4 focus:ring-caramel/20"
                      />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {["General", "Table booking", "Events & catering", "Wholesale beans", "Feedback"].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setForm({ ...form, subject: s })}
                          className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                            form.subject === s ? "bg-caramel text-cream" : "border border-cream/20 text-cream/60 hover:border-caramel-2 hover:text-cream"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us everything…"
                      className="mt-4 w-full resize-none rounded-2xl border border-cream/15 bg-cream/5 px-5 py-3.5 text-sm text-cream outline-none transition-all placeholder:text-cream/35 focus:border-caramel-2 focus:ring-4 focus:ring-caramel/20"
                    />
                    <button
                      type="submit"
                      className="group mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-caramel py-4 font-semibold text-cream transition-all hover:scale-[1.02] hover:bg-caramel-2 sm:w-auto sm:px-10"
                    >
                      Send Message
                      <Send size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Map-ish visual */}
          <Reveal delay={0.12} className="lg:col-span-2">
            <div className="relative h-full min-h-[420px] overflow-hidden rounded-[2rem]">
              <img src={px(17104305)} alt="Inside Orion Cafe" className="img-warm absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-2/85 via-espresso-2/20 to-transparent" />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute left-1/2 top-[38%] -translate-x-1/2"
              >
                <span className="relative grid h-14 w-14 place-items-center rounded-full bg-caramel text-cream shadow-2xl">
                  <MapPin size={26} />
                  <span className="absolute inset-0 animate-ping rounded-full bg-caramel/40" />
                </span>
              </motion.div>
              <div className="absolute inset-x-0 bottom-0 p-7 text-cream">
                <p className="font-display text-3xl italic">42 Roastery Lane</p>
                <p className="mt-1 text-sm text-cream/70">Two minutes from the old town square — follow the smell of fresh roast.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
