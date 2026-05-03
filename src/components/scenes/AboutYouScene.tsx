import { motion } from "framer-motion";
import { Particles } from "../Particles";
import { useContent } from "@/lib/contentStore";


export function AboutYouScene() {
  const { TRAITS: items } = useContent();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-20">
      <Particles variant="violet" count={15} />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-xs tracking-[0.4em] text-white/70"
      >
        18 YEARS OF BEING
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-3 font-script text-6xl text-white text-shadow-soft md:text-7xl"
      >
        undeniably you
      </motion.h2>

      <div className="mt-14 grid w-full max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
        {items.map((t, i) => (
          <motion.div
            key={t.word}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6, scale: 1.03 }}
            className="glass-lavender rounded-3xl p-6 text-center shadow-xl"
          >
            <p className="font-script text-4xl text-white">{t.word}</p>
            <p className="mt-3 text-sm text-white/85 italic">{t.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
