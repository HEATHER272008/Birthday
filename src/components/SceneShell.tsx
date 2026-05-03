import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function SceneShell({
  children,
  theme = "dark",
  className = "",
}: {
  children: ReactNode;
  theme?: "dark" | "purple";
  className?: string;
}) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className={`relative min-h-screen w-full overflow-hidden ${
        theme === "dark" ? "bg-dark-luxe text-gold-soft" : "bg-purple-celebration text-white"
      } ${className}`}
    >
      {theme === "dark" && (
        <>
          <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[oklch(0.75_0.18_60/15%)] blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-[30rem] w-[30rem] rounded-full bg-[oklch(0.85_0.13_80/10%)] blur-3xl" />
        </>
      )}
      {theme === "purple" && (
        <>
          <div className="pointer-events-none absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-pink-300/40 blur-3xl animate-float-slow" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-[32rem] w-[32rem] rounded-full bg-purple-400/40 blur-3xl animate-float-slow" />
        </>
      )}
      <div className="relative z-10">{children}</div>
    </motion.section>
  );
}
