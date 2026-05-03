// Floating, page-level cherry decorations.
// Used as a soft motif behind scenes — not too loud, just present.

import { motion } from "framer-motion";
import { Cherry } from "./Cherry";

type Variant = "gold" | "rose";

type Placement = {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  size: number;
  rotate: number;
  delay: number;
  variant: Variant;
  opacity: number;
};

const DEFAULT_PLACEMENTS: Placement[] = [
  { top: "8%", left: "5%", size: 44, rotate: -18, delay: 0.2, variant: "rose", opacity: 0.45 },
  { top: "14%", right: "7%", size: 36, rotate: 22, delay: 0.6, variant: "rose", opacity: 0.4 },
  { bottom: "12%", left: "8%", size: 52, rotate: 12, delay: 0.9, variant: "rose", opacity: 0.5 },
  { bottom: "18%", right: "6%", size: 40, rotate: -10, delay: 1.1, variant: "rose", opacity: 0.45 },
];

export function CherryAccents({
  placements = DEFAULT_PLACEMENTS,
}: {
  placements?: Placement[];
}) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {placements.map((p, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: -8, rotate: p.rotate - 6 }}
          animate={{ opacity: p.opacity, y: 0, rotate: p.rotate }}
          transition={{ delay: p.delay, duration: 1.4, ease: "easeOut" }}
          style={{
            position: "absolute",
            top: p.top,
            bottom: p.bottom,
            left: p.left,
            right: p.right,
          }}
          className="drop-shadow-[0_4px_12px_oklch(0.5_0.18_22/35%)]"
        >
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [p.rotate, p.rotate + 3, p.rotate] }}
            transition={{
              duration: 7 + (i % 3),
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
            }}
          >
            <Cherry size={p.size} variant={p.variant} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
