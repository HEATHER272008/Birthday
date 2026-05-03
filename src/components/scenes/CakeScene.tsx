import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Particles } from "../Particles";

const TOTAL_CANDLES = 18;
// Subtle curve so the row arcs gently (taller in the middle)
const CURVE_OFFSETS = Array.from({ length: TOTAL_CANDLES }, (_, i) => {
  const t = (i - (TOTAL_CANDLES - 1) / 2) / ((TOTAL_CANDLES - 1) / 2); // -1..1
  return Math.round(Math.abs(t) * 5); // 0..5px lower at the edges
});

export function CakeScene() {
  const [blown, setBlown] = useState<boolean[]>(Array(TOTAL_CANDLES).fill(false));
  const [wishMade, setWishMade] = useState(false);

  const blowCandle = (i: number) => {
    setBlown((prev) => {
      if (prev[i]) return prev;
      const next = [...prev];
      next[i] = true;
      if (next.every(Boolean)) {
        setTimeout(() => setWishMade(true), 700);
      }
      return next;
    });
  };

  const randomOrder = useMemo(() => {
    const arr = Array.from({ length: TOTAL_CANDLES }, (_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, []);

  const blowAll = () => {
    randomOrder.forEach((idx, order) => {
      if (!blown[idx]) {
        setTimeout(() => blowCandle(idx), order * 120);
      }
    });
  };

  const candles = Array.from({ length: TOTAL_CANDLES }, (_, i) => i);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16 sm:px-6 sm:py-20">
      <Particles variant="violet" count={wishMade ? 50 : 22} />

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-script text-4xl text-shadow-gold sm:text-5xl md:text-6xl"
        style={{ color: "oklch(0.85 0.13 320)" }}
      >
        Make a wish…
      </motion.h2>
      <p className="mt-3 text-[10px] tracking-[0.3em] text-gold-soft/70 sm:text-xs">
        TAP EACH CANDLE TO BLOW IT OUT
      </p>

      {/* Cake assembly — scales down on small screens to fit phone widths */}
      <div className="relative mt-16 flex origin-top scale-[0.62] flex-col items-center sm:mt-20 sm:scale-90 md:scale-100">
        {/* TOP TIER ASSEMBLY */}
        <div className="relative flex flex-col items-center">
          {/* All 18 candles - sit ABOVE the top tier */}
          <div className="relative z-30 flex h-20 w-[24rem] items-end justify-between px-3">
            {candles.map((i) => (
              <Candle
                key={i}
                index={i}
                blown={blown[i]}
                onBlow={() => blowCandle(i)}
                offsetY={CURVE_OFFSETS[i]}
              />
            ))}
          </div>

          {/* Top tier body */}
          <div
            className="relative -mt-1 h-20 w-[25rem] overflow-hidden rounded-t-[0.5rem] rounded-b-[1rem] ring-1 ring-[oklch(0.85_0.13_320/40%)]"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.45 0.18 305) 0%, oklch(0.34 0.15 300) 60%, oklch(0.24 0.11 295) 100%)",
              boxShadow:
                "0 14px 30px -10px oklch(0.18 0.12 295 / 60%), inset 0 2px 0 oklch(0.98 0.04 340 / 25%), inset 0 -8px 18px oklch(0.14 0.06 295 / 55%)",
            }}
          >
            <div
              className="absolute inset-x-0 top-0 h-3"
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.88 0.1 325), oklch(0.95 0.05 332), oklch(0.88 0.1 325))",
              }}
            />
            <div className="absolute left-0 right-0 top-2 flex justify-around px-2">
              {[...Array(11)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 rounded-b-full"
                  style={{
                    height: `${8 + ((i * 7) % 10)}px`,
                    background:
                      "linear-gradient(180deg, oklch(0.9 0.08 325), oklch(0.79 0.12 320))",
                  }}
                />
              ))}
            </div>
            <div className="absolute inset-x-4 bottom-3 h-px bg-[oklch(0.95_0.05_330/55%)]" />
          </div>
        </div>

        {/* BOTTOM TIER (no candles) */}
        <div className="relative -mt-2 flex flex-col items-center">
          <div
            className="relative h-32 w-[31rem] overflow-hidden rounded-t-[0.5rem] rounded-b-[1.35rem] ring-1 ring-[oklch(0.85_0.13_320/35%)]"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.36 0.14 300) 0%, oklch(0.22 0.11 295) 60%, oklch(0.13 0.08 295) 100%)",
              boxShadow:
                "0 32px 60px -16px oklch(0.18 0.12 295 / 70%), inset 0 2px 0 oklch(0.98 0.04 340 / 20%), inset 0 -12px 26px oklch(0.1 0.05 295 / 65%)",
            }}
          >
            <div
              className="absolute inset-x-0 top-0 h-3"
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.88 0.1 325), oklch(0.95 0.05 332), oklch(0.88 0.1 325))",
              }}
            />
            <div className="absolute left-0 right-0 top-2 flex justify-around px-3">
              {[...Array(14)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 rounded-b-full"
                  style={{
                    height: `${10 + ((i * 11) % 12)}px`,
                    background:
                      "linear-gradient(180deg, oklch(0.9 0.08 325), oklch(0.79 0.12 320))",
                  }}
                />
              ))}
            </div>
            <div className="absolute inset-x-8 top-6 h-px bg-[oklch(0.98_0.03_340/30%)]" />
            <div className="absolute bottom-5 left-0 right-0 flex justify-around px-5">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-[oklch(0.95_0.06_330)] shadow-[0_0_6px_oklch(0.85_0.13_320/80%)]"
                />
              ))}
            </div>
            <div className="absolute bottom-2 left-5 right-5 h-px bg-[oklch(0.92_0.08_330/50%)]" />
          </div>
        </div>

        {/* Plate / shadow */}
        <div className="relative -mt-1 h-2 w-[33rem] rounded-full bg-gradient-to-b from-[oklch(0.85_0.13_320/40%)] to-transparent blur-[1px]" />
        <div className="-mt-1 h-2 w-[28rem] rounded-full bg-black/60 blur-md" />
        <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[oklch(0.6_0.22_305/18%)] blur-3xl" />
      </div>


      <button
        onClick={blowAll}
        disabled={blown.every(Boolean)}
        className="mt-12 rounded-full border border-gold/50 px-7 py-3 text-[10px] tracking-[0.3em] text-gold transition-all hover:scale-105 hover:bg-gold/10 hover:glow-gold disabled:opacity-40 sm:text-xs"
      >
        {wishMade ? "WISH MADE ✦" : "BLOW THEM ALL"}
      </button>

      {wishMade && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 text-center font-script text-2xl text-gold text-shadow-gold sm:text-3xl"
        >
          Happy 18th, Angela
        </motion.p>
      )}
    </div>
  );
}

function Candle({
  index,
  blown,
  onBlow,
  offsetY,
}: {
  index: number;
  blown: boolean;
  onBlow: () => void;
  offsetY: number;
}) {
  const flickerDelay = `${(index % 5) * 0.08}s`;

  return (
    <button
      onClick={onBlow}
      className="group relative flex flex-col items-center transition-transform active:scale-90"
      aria-label={`Candle ${index + 1}`}
      style={{ transform: `translateY(${offsetY}px)` }}
    >
      {!blown && (
        <motion.span
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute -top-3 h-3 w-1.5 rounded-full bg-gradient-to-t from-amber-500 via-yellow-300 to-yellow-100 animate-flicker shadow-[0_0_10px_oklch(0.85_0.18_70/85%)]"
          style={{ animationDelay: flickerDelay }}
        />
      )}
      {blown && (
        <motion.span
          initial={{ opacity: 0.6, y: 0, scale: 0.8 }}
          animate={{ opacity: 0, y: -28, scale: 1.4 }}
          transition={{ duration: 1.6 }}
          className="absolute -top-5 h-3 w-3 rounded-full bg-white/30 blur-sm"
        />
      )}
      <span
        className="h-10 w-1.5 rounded-sm shadow-md sm:h-12"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.95 0.05 330) 0%, oklch(0.85 0.1 320) 50%, oklch(0.65 0.14 305) 100%)",
        }}
      />
    </button>
  );
}
