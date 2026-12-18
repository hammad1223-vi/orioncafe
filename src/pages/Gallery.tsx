import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, X } from "lucide-react";
import { GALLERY_IMAGES } from "../data/menu";
import { Reveal, SplitWords } from "../components/Reveal";

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-cream pt-32 md:pt-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.4em] text-caramel">
            <span className="h-px w-10 bg-caramel" /> Gallery
          </p>
        </Reveal>
        <h1 className="font-display text-5xl leading-[0.95] md:text-7xl">
          <SplitWords text="Moments, poured" /> <span className="italic text-caramel"><SplitWords text="in light" /></span>
        </h1>
        <Reveal delay={0.15}>
          <p className="mt-5 max-w-xl leading-relaxed text-espresso/60">
            A glimpse inside the cafe — the pours, the people, the steam. Click any photo to view it up close.
          </p>
        </Reveal>
      </div>

      {/* Masonry */}
      <div className="mx-auto max-w-7xl columns-2 gap-4 px-6 pb-28 pt-12 md:columns-3 md:gap-5 md:px-10 lg:columns-4">
        {GALLERY_IMAGES.map((img, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setSelected(i)}
            className="group relative mb-4 break-inside-avoid overflow-hidden rounded-[1.5rem] md:mb-5"
            data-cursor
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className={`img-warm w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${img.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-espresso-2/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="flex w-full items-center justify-between p-4">
                <span className="text-sm font-medium text-cream">{img.alt}</span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-cream text-espresso">
                  <Expand size={16} />
                </span>
              </div>
            </div>
          </motion.figure>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-espresso-2/92 p-4 backdrop-blur-md md:p-10"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-cream/10 text-cream transition hover:bg-caramel"
              aria-label="Close"
            >
              <X size={22} />
            </button>
            <motion.figure
              initial={{ scale: 0.85, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-full"
            >
              <img
                src={GALLERY_IMAGES[selected].src}
                alt={GALLERY_IMAGES[selected].alt}
                className="img-warm max-h-[80vh] w-auto rounded-[2rem] object-contain shadow-2xl"
              />
              <figcaption className="mt-4 text-center font-display text-xl italic text-cream/80">
                {GALLERY_IMAGES[selected].alt}
              </figcaption>
            </motion.figure>
            {/* prev / next */}
            <button
              onClick={(e) => { e.stopPropagation(); setSelected((selected - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length); }}
              className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream transition hover:bg-caramel"
              aria-label="Previous"
            >
              ←
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setSelected((selected + 1) % GALLERY_IMAGES.length); }}
              className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream transition hover:bg-caramel"
              aria-label="Next"
            >
              →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
