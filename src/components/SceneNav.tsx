import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function SceneNav({
  onPrev,
  onNext,
  showPrev = true,
  showNext = true,
  theme = "dark",
  current,
  total,
}: {
  onPrev?: () => void;
  onNext?: () => void;
  showPrev?: boolean;
  showNext?: boolean;
  theme?: "dark" | "purple";
  current: number;
  total: number;
}) {
  const btn =
    theme === "dark"
      ? "border-gold/40 text-gold hover:bg-gold/10 hover:border-gold"
      : "border-white/50 text-white hover:bg-white/20 hover:border-white";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 sm:bottom-6 sm:gap-3"
    >
      {showPrev && (
        <button
          onClick={onPrev}
          className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all hover:scale-110 sm:h-11 sm:w-11 ${btn}`}
          aria-label="Previous scene"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      )}
      <div
        className={`rounded-full border px-3 py-1.5 text-[10px] tracking-[0.25em] backdrop-blur-md sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.3em] ${btn}`}
      >
        {String(current).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
      {showNext && (
        <button
          onClick={onNext}
          className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all hover:scale-110 sm:h-11 sm:w-11 ${btn}`}
          aria-label="Next scene"
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      )}
    </motion.div>
  );
}
