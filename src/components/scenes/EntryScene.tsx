import { motion } from "framer-motion";
import { Particles } from "../Particles";
import { CherryAccents } from "../CherryAccents";

export function EntryScene({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Particles variant="gold" count={20} />
      <CherryAccents
        placements={[
          { top: "10%", left: "6%", size: 46, rotate: -16, delay: 1.4, variant: "rose", opacity: 0.55 },
          { top: "16%", right: "8%", size: 34, rotate: 20, delay: 1.8, variant: "rose", opacity: 0.45 },
          { bottom: "14%", left: "9%", size: 40, rotate: 8, delay: 2.2, variant: "rose", opacity: 0.5 },
          { bottom: "20%", right: "7%", size: 38, rotate: -12, delay: 2.5, variant: "rose", opacity: 0.45 },
        ]}
      />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.3 }}
        className="font-script text-2xl text-gold/80 md:text-3xl"
      >
        for someone special...
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, delay: 0.8, ease: "easeOut" }}
        className="font-display mt-6 text-6xl font-light tracking-wide text-shadow-gold md:text-8xl"
      >
        A Letter for <em className="font-script font-normal text-gold">Angela</em>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1.6 }}
        className="mt-8 max-w-md text-sm tracking-[0.3em] text-gold-soft/70"
      >
        18 · MAY 03 · 2026
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.2 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={onNext}
        className="mt-14 rounded-full border border-gold/50 px-10 py-4 text-xs tracking-[0.4em] text-gold transition-all hover:border-gold hover:bg-gold/10 hover:glow-gold"
      >
        ENTER
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 3 }}
        className="absolute bottom-24 text-xs tracking-widest text-gold/40"
      >
        scroll quietly · breathe slowly
      </motion.div>
    </div>
  );
}
