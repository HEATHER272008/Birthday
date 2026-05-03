import { motion } from "framer-motion";
import { Particles } from "../Particles";
import { useContent } from "@/lib/contentStore";


export function MemoryHighlightScene() {
  const { HIGHLIGHTS } = useContent();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-20">
      <Particles variant="violet" count={18} />

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-script text-5xl text-white text-shadow-soft md:text-6xl"
      >
        Moments I keep ✨
      </motion.h2>

      <div className="mt-16 flex w-full max-w-6xl flex-col gap-20">
        {HIGHLIGHTS.map((h, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9 }}
            className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 ? "md:[direction:rtl]" : ""}`}
          >
            <div className="overflow-hidden rounded-3xl shadow-2xl glow-violet [direction:ltr]">
              <img src={h.img} alt={h.title} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="[direction:ltr]">
              <p className="text-xs tracking-[0.4em] text-white/70">MEMORY · 0{i + 1}</p>
              <h3 className="mt-3 font-script text-5xl text-white">{h.title}</h3>
              <p className="mt-5 font-display text-xl leading-relaxed text-white/90">
                {h.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
