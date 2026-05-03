import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const MESSAGES = [
  "You're doing great.",
  "I'm proud of you.",
  "You deserve this.",
  "Take your time…",
  "You are so loved.",
  "Keep going, Angela.",
  "This is all for you.",
  "You're magic, you know that?",
];

type FloatingMsg = {
  id: number;
  text: string;
  top: number;
  left: number;
};

export function FloatingMessages() {
  const [messages, setMessages] = useState<FloatingMsg[]>([]);

  useEffect(() => {
    let lastIndex = -1;
    let counter = 0;

    const spawn = () => {
      let idx = Math.floor(Math.random() * MESSAGES.length);
      if (idx === lastIndex) idx = (idx + 1) % MESSAGES.length;
      lastIndex = idx;

      const msg: FloatingMsg = {
        id: counter++,
        text: MESSAGES[idx],
        // keep within safe central band (avoid nav bar at bottom + header area)
        top: 20 + Math.random() * 50,
        left: 10 + Math.random() * 70,
      };
      setMessages((prev) => [...prev, msg]);

      // auto-remove after fade out
      setTimeout(() => {
        setMessages((prev) => prev.filter((m) => m.id !== msg.id));
      }, 6000);
    };

    // initial delay so it doesn't appear instantly
    const initial = setTimeout(spawn, 8000);
    const interval = setInterval(spawn, 12000 + Math.random() * 8000);

    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <AnimatePresence>
        {messages.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: -10, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute font-script text-lg text-gold-soft/80 text-shadow-gold sm:text-xl"
            style={{
              top: `${m.top}%`,
              left: `${m.left}%`,
            }}
          >
            {m.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
