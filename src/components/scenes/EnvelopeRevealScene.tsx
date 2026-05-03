import { motion } from "framer-motion";
import { useState } from "react";
import { Heart } from "lucide-react";
import { Particles } from "../Particles";

export function EnvelopeRevealScene({ onNext }: { onNext: () => void }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    setOpened(true);
    setTimeout(onNext, 2200);
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6">
      <Particles variant="gold" count={opened ? 40 : 12} />

      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 12, delay: 0.2 }}
        className="relative"
      >
        <motion.div
          animate={opened ? { y: -40, scale: 1.05 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative h-64 w-96 max-w-[90vw] cursor-pointer"
          onClick={!opened ? handleOpen : undefined}
        >
          {/* Envelope body */}
          <div className="absolute inset-0 rounded-md bg-gradient-to-br from-[oklch(0.35_0.06_30)] to-[oklch(0.22_0.04_30)] shadow-2xl glow-gold" />

          {/* Bottom flap */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 rounded-b-md bg-gradient-to-br from-[oklch(0.3_0.05_30)] to-[oklch(0.18_0.03_30)] border-t border-gold/20" />

          {/* Side flap left */}
          <div
            className="absolute left-0 top-0 h-full w-1/2 origin-right"
            style={{
              clipPath: "polygon(0 0, 100% 50%, 0 100%)",
              background: "linear-gradient(135deg, oklch(0.32 0.05 30), oklch(0.2 0.03 30))",
            }}
          />

          {/* Top flap (animates open) */}
          <motion.div
            animate={opened ? { rotateX: -180 } : { rotateX: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            style={{
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
              clipPath: "polygon(0 0, 100% 0, 50% 60%)",
              background: "linear-gradient(180deg, oklch(0.38 0.07 35), oklch(0.25 0.04 30))",
            }}
            className="absolute inset-0 border-b border-gold/30"
          />

          {/* Wax seal */}
          {!opened && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
              className="absolute left-1/2 top-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[oklch(0.55_0.2_25)] to-[oklch(0.35_0.15_20)] shadow-lg animate-pulse-glow"
            >
              <Heart className="h-7 w-7 fill-gold text-gold" />
            </motion.div>
          )}

          {/* Light burst when opened */}
          {opened && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 2.5 }}
              transition={{ duration: 1.5 }}
              className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[oklch(0.85_0.13_80/60%)] blur-2xl"
            />
          )}
        </motion.div>
      </motion.div>

      {!opened && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12 font-script text-2xl text-gold animate-pulse"
        >
          Tap to open ✨
        </motion.p>
      )}
    </div>
  );
}
