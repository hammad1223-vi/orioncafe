import { motion } from "framer-motion";

export default function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-espresso-2"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Coffee cup with filling liquid + steam */}
      <div className="relative mb-8">
        <div className="absolute left-1/2 -translate-x-1/2 -top-10 flex gap-3">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="steam-wisp"
              style={{ animationDelay: `${i * 0.55}s`, left: `${i * 14 - 14}px` }}
            />
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative h-24 w-32 rounded-b-[2.5rem] rounded-t-lg border-[3px] border-cream/90 overflow-hidden"
        >
          <motion.div
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-caramel to-caramel-2"
            initial={{ height: "0%" }}
            animate={{ height: "78%" }}
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
          />
          <div className="absolute right-[-22px] top-4 h-10 w-8 rounded-r-full border-[3px] border-cream/90" />
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.6 }}
        className="font-display text-3xl md:text-4xl text-cream italic"
      >
        Orion <span className="text-caramel-2">Cafe</span>
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="mt-2 text-[11px] uppercase tracking-[0.45em] text-cream/50"
      >
        Coffee · Tea · Craft
      </motion.p>

      {/* Progress bar */}
      <div className="mt-8 h-[2px] w-44 overflow-hidden rounded bg-cream/15">
        <motion.div
          className="h-full bg-caramel-2"
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
        />
      </div>
    </motion.div>
  );
}
