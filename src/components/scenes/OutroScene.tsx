import { motion } from "framer-motion";
import { useState } from "react";
import { BookOpen, Loader2, Check } from "lucide-react";
import { Particles } from "../Particles";
import { CherryAccents } from "../CherryAccents";
import { generateBookPDF } from "@/lib/bookExport";

const STORAGE_KEY = "angela-extra-wishes";

export function OutroScene() {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const handleDownload = async () => {
    if (status === "loading") return;
    setStatus("loading");
    try {
      let extraWishes: string[] = [];
      try {
        extraWishes = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      } catch {
        /* ignore */
      }
      await generateBookPDF(extraWishes);
      setStatus("done");
      setTimeout(() => setStatus("idle"), 3500);
    } catch (err) {
      console.error("Book export failed", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3500);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
      <Particles variant="violet" count={40} />
      <CherryAccents
        placements={[
          { top: "9%", left: "5%", size: 50, rotate: -18, delay: 0.4, variant: "rose", opacity: 0.5 },
          { top: "12%", right: "6%", size: 38, rotate: 22, delay: 0.7, variant: "rose", opacity: 0.45 },
          { bottom: "10%", left: "7%", size: 44, rotate: 10, delay: 1.0, variant: "rose", opacity: 0.5 },
          { bottom: "16%", right: "8%", size: 36, rotate: -14, delay: 1.3, variant: "rose", opacity: 0.45 },
        ]}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="mb-8"
      >
        <div className="relative">
          <svg
            viewBox="0 0 32 32"
            className="h-20 w-20 drop-shadow-[0_0_18px_oklch(0.85_0.15_350/70%)] animate-pulse-glow"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="heartGrad" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="oklch(0.95 0.06 350)" />
                <stop offset="55%" stopColor="oklch(0.82 0.15 350)" />
                <stop offset="100%" stopColor="oklch(0.7 0.18 355)" />
              </radialGradient>
            </defs>
            <path
              d="M16 27.5s-10.5-6.6-10.5-14A6 6 0 0 1 16 9.2 6 6 0 0 1 26.5 13.5c0 7.4-10.5 14-10.5 14z"
              fill="url(#heartGrad)"
            />
          </svg>
          <div className="absolute inset-0 -z-10 rounded-full bg-pink-400/40 blur-2xl" />
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="text-[10px] tracking-[0.5em] text-gold-soft/70 sm:text-xs"
      >
        — HEATHER —
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 1.2 }}
        className="mt-8 font-script text-5xl text-shadow-gold sm:text-6xl md:text-7xl"
        style={{ color: "oklch(0.85 0.13 320)" }}
      >
        Thank you, Angela
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="mt-8 max-w-xl font-display text-base leading-relaxed text-gold-soft/90 sm:text-lg"
      >
        for being you, for letting me celebrate you,
        <br />
        and for filling these eighteen years
        <br />
        with so much light.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1.5 }}
        className="mt-14 flex flex-col items-center gap-4"
      >
        <div className="h-px w-32 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
        <p className="font-script text-2xl text-gold text-shadow-gold sm:text-3xl">
          With all our love
        </p>
        <p className="text-[10px] tracking-[0.4em] text-gold-soft/60 sm:text-xs">
          MAY · 03 · 2026
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="mt-14 flex flex-col items-center gap-3"
      >
        <p className="max-w-sm font-display text-xs italic text-gold-soft/75 sm:text-sm">
          take this with you — a printable keepsake of everything in here,
          made into a little book for your shelf 📖
        </p>
        <motion.button
          onClick={handleDownload}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          disabled={status === "loading"}
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-gold/50 bg-gradient-to-br from-[oklch(0.3_0.08_50)] to-[oklch(0.18_0.05_30)] px-7 py-3.5 font-display text-sm tracking-[0.2em] text-gold-soft shadow-[0_8px_30px_-8px_oklch(0.7_0.18_60/60%)] transition-all hover:border-gold hover:text-gold disabled:opacity-70"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : status === "done" ? (
            <Check className="h-4 w-4" />
          ) : (
            <BookOpen className="h-4 w-4" />
          )}
          <span className="relative">
            {status === "loading"
              ? "binding your book…"
              : status === "done"
                ? "saved — happy printing!"
                : status === "error"
                  ? "something went wrong, try again"
                  : "DOWNLOAD THE BOOK"}
          </span>
        </motion.button>
        <p className="text-[10px] tracking-[0.3em] text-gold-soft/50">
          A5 · PRINT-READY · PDF
        </p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1.5 }}
        className="mt-10 text-[10px] tracking-[0.3em] text-gold-soft/40"
      >
        ✦ scroll back anytime to relive it ✦
      </motion.p>
    </div>
  );
}
