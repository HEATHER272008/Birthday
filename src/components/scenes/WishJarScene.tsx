import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Sparkles, Plus } from "lucide-react";
import { Particles } from "../Particles";
import { useContent } from "@/lib/contentStore";

const STORAGE_KEY = "angela-extra-wishes";

// little folded paper colors — varied so the jar feels handmade
const PAPER_COLORS = [
  "from-pink-200 to-pink-300",
  "from-rose-200 to-rose-300",
  "from-amber-200 to-orange-300",
  "from-violet-200 to-purple-300",
  "from-fuchsia-200 to-pink-300",
  "from-yellow-100 to-amber-200",
  "from-indigo-200 to-violet-300",
];

export function WishJarScene() {
  const { SEED_WISHES } = useContent();
  const [extra, setExtra] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });
  const wishes = [...extra, ...SEED_WISHES];
  const [input, setInput] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const [shake, setShake] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(extra));
    } catch {
      /* ignore */
    }
  }, [extra]);

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      setExtra((w) => [input.trim(), ...w]);
      setInput("");
      setShake((s) => s + 1); // celebratory jar shake
    }
  };

  // deterministic positions for each paper inside the jar
  const papers = useMemo(() => {
    return wishes.map((text, i) => {
      // pseudo-random but stable per index
      const r = (n: number) => {
        const x = Math.sin(i * 9.31 + n) * 10000;
        return x - Math.floor(x);
      };
      return {
        text,
        color: PAPER_COLORS[i % PAPER_COLORS.length],
        // x relative to jar center (-1..1), y from bottom (0..1)
        x: (r(1) - 0.5) * 1.6,
        y: r(2) * 0.55,
        rot: (r(3) - 0.5) * 50,
        size: 0.7 + r(4) * 0.5,
      };
    });
  }, [wishes]);

  const drawWish = () => {
    if (wishes.length === 0) return;
    const idx = Math.floor(Math.random() * wishes.length);
    setSelected(idx);
    setShake((s) => s + 1);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <Particles variant="violet" count={20} />

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-script text-4xl text-white text-shadow-soft md:text-5xl"
      >
        A jar full of wishes ✨
      </motion.h2>
      <p className="mt-2 max-w-md text-center text-sm text-white/80">
        wishes for you — fold one in, or shake the jar for a surprise
      </p>

      {/* Two-column layout: jar | controls */}
      <div className="mt-8 grid w-full max-w-5xl items-center gap-10 md:grid-cols-[auto_1fr]">
        {/* THE LITERAL JAR */}
        <div className="flex justify-center">
          <motion.div
            key={shake}
            initial={{ rotate: 0 }}
            animate={{ rotate: [0, -3, 3, -2, 2, 0] }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="relative"
            style={{ width: 240, height: 300 }}
          >
            {/* JAR LID */}
            <div
              className="absolute left-1/2 top-0 -translate-x-1/2 rounded-md"
              style={{
                width: 150,
                height: 26,
                background:
                  "linear-gradient(180deg, oklch(0.55 0.12 30), oklch(0.4 0.1 30))",
                boxShadow: "inset 0 -4px 0 oklch(0.3 0.08 30), 0 4px 8px rgba(0,0,0,0.4)",
              }}
            />
            {/* JAR NECK */}
            <div
              className="absolute left-1/2 -translate-x-1/2"
              style={{
                top: 24,
                width: 132,
                height: 16,
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.25), rgba(255,255,255,0.1))",
                borderLeft: "2px solid rgba(255,255,255,0.35)",
                borderRight: "2px solid rgba(255,255,255,0.35)",
              }}
            />

            {/* JAR BODY (glass) */}
            <div
              className="absolute left-1/2 -translate-x-1/2 overflow-hidden"
              style={{
                top: 40,
                width: 210,
                height: 250,
                borderRadius: "20px 20px 60px 60px / 20px 20px 40px 40px",
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.18) 100%)",
                border: "2px solid rgba(255,255,255,0.35)",
                boxShadow:
                  "inset 0 0 40px rgba(255,255,255,0.15), inset -8px 0 20px rgba(255,255,255,0.1), inset 8px 0 20px rgba(0,0,0,0.15), 0 12px 30px rgba(0,0,0,0.4)",
                backdropFilter: "blur(2px)",
              }}
            >
              {/* glass highlight */}
              <div
                className="pointer-events-none absolute"
                style={{
                  top: 10,
                  left: 14,
                  width: 12,
                  height: 180,
                  borderRadius: "50%",
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.6), rgba(255,255,255,0))",
                  filter: "blur(2px)",
                }}
              />

              {/* fairy sparkle dust inside the jar */}
              {[...Array(14)].map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute h-1 w-1 rounded-full bg-yellow-200"
                  style={{
                    left: `${10 + ((i * 37) % 80)}%`,
                    top: `${15 + ((i * 53) % 70)}%`,
                    filter: "blur(0.5px)",
                    boxShadow: "0 0 6px rgba(255,230,150,0.9)",
                  }}
                  animate={{
                    opacity: [0.2, 1, 0.2],
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 2.5 + (i % 4) * 0.4,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}

              {/* folded paper wishes inside */}
              <div className="absolute inset-0">
                {papers.map((p, i) => {
                  const left = 50 + p.x * 30;
                  const bottom = 4 + p.y * 55;
                  const isPicked = selected === i;
                  return (
                    <motion.button
                      type="button"
                      key={`${p.text}-${i}`}
                      onClick={() => setSelected(i)}
                      initial={{ y: -200, opacity: 0, rotate: 0 }}
                      animate={{
                        y: isPicked ? -160 : 0,
                        opacity: 1,
                        rotate: p.rot,
                        scale: isPicked ? 1.15 : 1,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 120,
                        damping: 14,
                        delay: i * 0.08,
                      }}
                      whileHover={{ scale: 1.1, y: -4, zIndex: 30 }}
                      className={`absolute bg-gradient-to-br ${p.color} shadow-md`}
                      style={{
                        left: `${left}%`,
                        bottom: `${bottom}%`,
                        width: 38 * p.size,
                        height: 24 * p.size,
                        transform: `translate(-50%, 0)`,
                        borderRadius: 4,
                        backgroundImage: `linear-gradient(180deg, transparent 49%, rgba(0,0,0,0.15) 50%, transparent 51%)`,
                      }}
                      aria-label={`Wish: ${p.text}`}
                    >
                      <span className="sr-only">{p.text}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* JAR LABEL */}
            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-sm bg-amber-50/90 px-3 py-1.5 text-center shadow"
              style={{
                top: 160,
                width: 120,
                transform: "translateX(-50%) rotate(-2deg)",
              }}
            >
              <p className="font-script text-sm text-rose-700 leading-none">
                for Angela
              </p>
              <p className="text-[7px] uppercase tracking-[0.2em] text-rose-700/70 mt-1">
                wishes · 18
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right column: form + button + counter */}
        <div className="flex flex-col items-center gap-5 md:items-start">
          <div className="text-center md:text-left">
            <p className="font-script text-3xl text-white">
              {wishes.length} {wishes.length === 1 ? "wish" : "wishes"} inside
            </p>
            <p className="text-xs text-white/60 mt-1">
              {extra.length > 0
                ? `${extra.length} from you`
                : "add the first one"}
            </p>
          </div>

          <form onSubmit={add} className="flex w-full max-w-md gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="add a wish..."
              className="glass-lavender flex-1 rounded-full px-5 py-3 text-sm text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/40"
            />
            <button
              type="submit"
              className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white text-purple-600 transition-transform hover:scale-110"
              aria-label="Add wish"
            >
              <Plus />
            </button>
          </form>

          <button
            onClick={drawWish}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 to-purple-500 px-6 py-3 text-sm font-medium uppercase tracking-[0.2em] text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            <Sparkles className="h-4 w-4" />
            shake the jar
          </button>
        </div>
      </div>

      {/* Drawn wish reveal */}
      <AnimatePresence>
        {selected !== null && papers[selected] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-md p-6"
          >
            <motion.div
              initial={{ scale: 0.6, rotate: -10, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden px-10 py-14 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
              style={{
                borderRadius: 10,
                backgroundImage: `linear-gradient(180deg, transparent 49.5%, rgba(190,80,90,0.18) 50%, transparent 50.5%), linear-gradient(180deg, #fff7ed 0%, #ffe4e6 100%)`,
                border: "1px solid rgba(190,80,90,0.25)",
              }}
            >
              <div
                aria-hidden
                className={`pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br ${papers[selected].color} opacity-60 blur-2xl`}
              />

              <Sparkles className="absolute right-5 top-5 h-7 w-7 text-amber-500 drop-shadow" />

              <p className="relative text-[10px] font-semibold uppercase tracking-[0.4em] text-rose-700/80">
                a wish unfolded
              </p>
              <p className="relative mt-4 font-script text-4xl leading-snug text-rose-900 md:text-5xl">
                "{papers[selected].text}"
              </p>

              <div className="relative mt-8 flex items-center justify-between gap-4">
                <span className="font-script text-base text-rose-700/70">
                  for Angela, with love
                </span>
                <button
                  onClick={() => setSelected(null)}
                  className="rounded-full bg-rose-900 px-5 py-2 text-[10px] uppercase tracking-[0.3em] text-rose-50 transition hover:bg-rose-800"
                >
                  fold it back ↺
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
