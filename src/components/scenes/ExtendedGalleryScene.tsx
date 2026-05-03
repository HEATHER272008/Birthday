import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Particles } from "../Particles";
import m1 from "@/assets/memory-1.jpg";
import m2 from "@/assets/memory-2.jpg";
import m3 from "@/assets/memory-3.jpg";
import m4 from "@/assets/memory-4.jpg";
import m5 from "@/assets/memory-5.jpg";
import m6 from "@/assets/memory-6.jpg";

const PAGES = [
  [
    { src: m1, caption: "mirror moments, messy hair, passing time." },
    { src: m2, caption: "golden hour" },
    { src: m6, caption: "a quick hug in the sunlight." },
  ],
  [
    { src: m3, caption: "graduation day, you made it." },
    { src: m5, caption: "sitting around and talking like usual." },
    { src: m4, caption: "flowers, medals, and a proud moment." },
  ],
];

export function ExtendedGalleryScene() {
  const [page, setPage] = useState(0);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-20">
      <Particles variant="violet" count={15} />

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-script text-5xl text-white text-shadow-soft md:text-6xl"
      >
        More memories 📸
      </motion.h2>
      <p className="mt-3 text-sm text-white/80">page {page + 1} of {PAGES.length}</p>

      <div className="mt-12 w-full max-w-6xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {PAGES[page].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="glass-lavender overflow-hidden rounded-3xl shadow-xl"
              >
                <img src={img.src} alt={img.caption} loading="lazy" className="aspect-[3/4] w-full object-cover" />
                <p className="p-4 text-center font-script text-xl text-white">{img.caption}</p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-10 flex items-center gap-4">
        <button
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
          className="flex h-12 w-12 items-center justify-center rounded-full glass-lavender text-white transition-all hover:scale-110 disabled:opacity-30"
        >
          <ChevronLeft />
        </button>
        <div className="flex gap-2">
          {PAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`h-2 rounded-full transition-all ${page === i ? "w-8 bg-white" : "w-2 bg-white/40"}`}
            />
          ))}
        </div>
        <button
          onClick={() => setPage((p) => Math.min(PAGES.length - 1, p + 1))}
          disabled={page === PAGES.length - 1}
          className="flex h-12 w-12 items-center justify-center rounded-full glass-lavender text-white transition-all hover:scale-110 disabled:opacity-30"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
