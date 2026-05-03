import { useMemo } from "react";

export function Particles({ variant = "gold", count = 25 }: { variant?: "gold" | "violet"; count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 6 + Math.random() * 8,
        size: 2 + Math.random() * 5,
      })),
    [count]
  );

  const color =
    variant === "gold"
      ? "bg-[oklch(0.85_0.13_80/70%)] shadow-[0_0_10px_oklch(0.75_0.18_60/80%)]"
      : "bg-[oklch(0.95_0.05_350/80%)] shadow-[0_0_12px_oklch(0.7_0.25_305/80%)]";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className={`absolute rounded-full animate-drift ${color}`}
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
