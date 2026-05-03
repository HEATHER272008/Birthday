import { motion } from "framer-motion";
import { useState } from "react";
import { Gift, Sparkles } from "lucide-react";
import { Particles } from "../Particles";

export function FinalSurpriseScene() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-20">
      <Particles variant="violet" count={opened ? 60 : 20} />

      {!opened ? (
        <>
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-script text-5xl text-white text-shadow-soft md:text-6xl"
          >
            One last surprise 🎁
          </motion.h2>
          <p className="mt-3 text-sm text-white/80">go on, you've earned it</p>

          <motion.button
            onClick={() => setOpened(true)}
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
            whileHover={{ scale: 1.08, rotate: 3 }}
            whileTap={{ scale: 0.95 }}
            className="mt-12 flex h-44 w-44 items-center justify-center rounded-3xl bg-gradient-to-br from-pink-300 to-purple-500 shadow-2xl glow-violet animate-pulse-glow"
          >
            <Gift className="h-20 w-20 text-white" />
          </motion.button>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center text-center"
        >
          <Sparkles className="h-12 w-12 text-white animate-pulse-glow rounded-full" />

          <h2 className="mt-6 font-script text-6xl text-white text-shadow-soft md:text-7xl">
            Happy Birthday, Angela
          </h2>

          <div className="mt-10 max-w-2xl glass-lavender rounded-3xl p-8 md:p-12 shadow-2xl">
            <p className="font-display text-xl leading-relaxed text-white md:text-2xl">
              The real surprise was never the gift.
              <br />
              <span className="font-script text-3xl text-pink-100">It's that I made all of this just for you.</span>
              <br />
              <br />
              Every scene, every word, every flicker of candlelight —
              that's how much you mean to me.
            </p>
            <p className="mt-8 font-script text-2xl text-white">
              Here's to 18 years of you. And every year after.
              <br />
              💜🎂✨
            </p>
          </div>

          <p className="mt-10 text-xs tracking-[0.4em] text-white/70">— THE END · MAY 03 · 2026 —</p>
        </motion.div>
      )}
    </div>
  );
}
