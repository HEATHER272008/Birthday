import { motion } from "framer-motion";
import { useState } from "react";
import { Lock } from "lucide-react";
import { Particles } from "../Particles";

const PASSWORDS = ["moises", "john moises", "jm"];

export function SecretUnlockScene({ onNext }: { onNext: () => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (PASSWORDS.includes(value.trim().toLowerCase())) {
      setUnlocked(true);
      setError(false);
      setTimeout(onNext, 1400);
    } else {
      setError(true);
      setTimeout(() => setError(false), 800);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Particles variant="gold" count={15} />

      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 15 }}
        className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-gold/40 glow-gold"
      >
        <Lock className="h-8 w-8 text-gold" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-display text-4xl text-gold md:text-5xl"
      >
        Who does she love?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 max-w-sm text-sm text-gold-soft/70"
      >
        whisper his name to unlock what's been waiting for you
      </motion.p>

      <motion.form
        onSubmit={handleSubmit}
        animate={error ? { x: [-12, 12, -8, 8, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="mt-10 flex flex-col items-center gap-4"
      >
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="• • • • • •"
          autoFocus
          disabled={unlocked}
          className={`w-72 rounded-full border-2 bg-transparent px-6 py-4 text-center font-script text-2xl tracking-widest text-gold placeholder:text-gold/30 focus:outline-none ${
            error ? "border-destructive" : "border-gold/40 focus:border-gold focus:glow-gold"
          }`}
        />
        <button
          type="submit"
          disabled={unlocked}
          className="rounded-full border border-gold/50 px-8 py-3 text-xs tracking-[0.3em] text-gold transition-all hover:bg-gold/10 hover:glow-gold disabled:opacity-50"
        >
          {unlocked ? "OPENING..." : "UNLOCK"}
        </button>
      </motion.form>

      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-xs text-destructive"
        >
          not quite... try again, gently
        </motion.p>
      )}
    </div>
  );
}
