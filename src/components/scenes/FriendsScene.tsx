import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Mail, X, Shuffle } from "lucide-react";
import { Particles } from "../Particles";
import { CherryAccents } from "../CherryAccents";
import { useContent } from "@/lib/contentStore";


// Fisher-Yates
function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function FriendsScene() {
  const { FRIENDS } = useContent();
  const [open, setOpen] = useState<number | null>(null);
  // a token that changes whenever we want to re-shuffle / replay the entrance
  const [shuffleToken, setShuffleToken] = useState(0);

  // initial random order on mount
  const [order, setOrder] = useState<number[]>(() =>
    shuffleArray(FRIENDS.map((_, i) => i)),
  );

  const reshuffle = () => {
    setOrder((prev) => shuffleArray(prev));
    setShuffleToken((t) => t + 1);
  };

  // small randomized rotations per card so each entrance feels "thrown into place"
  const rotations = useMemo(
    () => order.map(() => (Math.random() * 16 - 8).toFixed(2)),
    // re-roll on every shuffle
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [shuffleToken, order.length],
  );

  // gentle auto idle: nothing fancy, just ensures first paint plays the deal-in
  useEffect(() => {
    // noop — initial mount already animates via key
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-20">
      <Particles variant="violet" count={20} />
      <CherryAccents
        placements={[
          { top: "6%", left: "4%", size: 44, rotate: -16, delay: 0.4, variant: "rose", opacity: 0.5 },
          { bottom: "8%", right: "5%", size: 48, rotate: 14, delay: 0.8, variant: "rose", opacity: 0.5 },
        ]}
      />

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-script text-5xl text-white text-shadow-soft md:text-6xl"
      >
        Messages from your friends 💌
      </motion.h2>
      <p className="mt-3 max-w-md text-center text-sm text-white/80">
        tap an envelope to read what they wrote for you
      </p>

      <button
        onClick={reshuffle}
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/90 backdrop-blur-md transition-all hover:bg-white/20 hover:scale-105"
      >
        <Shuffle className="h-3.5 w-3.5" />
        shuffle
      </button>

      <div className="mt-10 grid w-full max-w-5xl grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {order.map((friendIdx, position) => {
            const f = FRIENDS[friendIdx];
            const rot = rotations[position] ?? "0";
            return (
              <motion.button
                layout
                key={`${shuffleToken}-${friendIdx}`}
                initial={{
                  opacity: 0,
                  y: -120,
                  rotate: Number(rot) * 3,
                  scale: 0.6,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotate: Number(rot),
                  scale: 1,
                }}
                exit={{ opacity: 0, scale: 0.7, y: 40 }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 18,
                  delay: position * 0.07,
                }}
                whileHover={{
                  scale: 1.06,
                  y: -8,
                  rotate: 0,
                  transition: { type: "spring", stiffness: 300, damping: 15 },
                }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setOpen(friendIdx)}
                className={`group relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br ${f.color} p-6 text-left shadow-xl transition-shadow hover:shadow-2xl`}
              >
                <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]" />
                <div className="pointer-events-none absolute -inset-1 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-white/30 blur-2xl" />
                </div>
                <div className="relative flex h-full flex-col justify-between text-white">
                  <Mail className="h-7 w-7 opacity-90" />
                  <div>
                    <p className="text-xs tracking-[0.3em] opacity-80">FROM</p>
                    <p className="font-script text-3xl">{f.name}</p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-6"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-lg rounded-3xl bg-gradient-to-br ${FRIENDS[open].color} p-8 shadow-2xl`}
            >
              <button
                onClick={() => setOpen(null)}
                className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white hover:bg-white/30"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              <p className="text-xs tracking-[0.3em] text-white/80">A LETTER FROM</p>
              <p className="font-script text-4xl text-white">{FRIENDS[open].name}</p>
              <div className="mt-6 rounded-2xl bg-white/20 p-6 backdrop-blur">
                <p className="font-display text-lg leading-relaxed text-white">
                  "{FRIENDS[open].message}"
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
