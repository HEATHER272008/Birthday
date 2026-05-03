// A delicate, elegant cherry illustration — used as a subtle motif throughout.
// Two cherries hanging from a curved stem with a small leaf.
// Designed to feel hand-drawn and editorial, not cartoony.

type CherryProps = {
  className?: string;
  size?: number;
  /** 'gold' uses warm gold/amber palette, 'rose' uses soft rose/cherry palette */
  variant?: "gold" | "rose";
  ariaLabel?: string;
};

export function Cherry({ className = "", size = 28, variant = "rose", ariaLabel = "cherry" }: CherryProps) {
  const isRose = variant === "rose";
  const fruitTop = isRose ? "oklch(0.78 0.16 18)" : "oklch(0.85 0.13 60)";
  const fruitMid = isRose ? "oklch(0.62 0.20 22)" : "oklch(0.72 0.17 55)";
  const fruitDeep = isRose ? "oklch(0.46 0.18 22)" : "oklch(0.55 0.15 50)";
  const stem = isRose ? "oklch(0.55 0.10 110)" : "oklch(0.6 0.10 90)";
  const leaf = isRose ? "oklch(0.65 0.13 145)" : "oklch(0.7 0.12 125)";
  const leafDark = isRose ? "oklch(0.5 0.13 145)" : "oklch(0.55 0.12 125)";
  const highlight = "oklch(0.98 0.04 30 / 70%)";

  const gradId = `cherryGrad-${variant}`;
  const leafGradId = `leafGrad-${variant}`;

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={ariaLabel}
    >
      <defs>
        <radialGradient id={gradId} cx="35%" cy="32%" r="70%">
          <stop offset="0%" stopColor={fruitTop} />
          <stop offset="55%" stopColor={fruitMid} />
          <stop offset="100%" stopColor={fruitDeep} />
        </radialGradient>
        <linearGradient id={leafGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={leaf} />
          <stop offset="100%" stopColor={leafDark} />
        </linearGradient>
      </defs>

      {/* stems */}
      <path
        d="M32 6 C 30 14, 22 22, 20 30"
        fill="none"
        stroke={stem}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M32 6 C 34 14, 42 22, 44 30"
        fill="none"
        stroke={stem}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* leaf */}
      <path
        d="M32 6 C 40 4, 48 8, 50 14 C 44 14, 36 12, 32 6 Z"
        fill={`url(#${leafGradId})`}
      />
      <path
        d="M33 7 C 39 9, 45 11, 49 13"
        fill="none"
        stroke={leafDark}
        strokeWidth="0.6"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* left cherry */}
      <circle cx="20" cy="44" r="12" fill={`url(#${gradId})`} />
      <ellipse cx="16" cy="40" rx="3.5" ry="2.2" fill={highlight} opacity="0.75" />

      {/* right cherry */}
      <circle cx="44" cy="46" r="12.5" fill={`url(#${gradId})`} />
      <ellipse cx="40" cy="42" rx="3.5" ry="2.2" fill={highlight} opacity="0.75" />
    </svg>
  );
}

/** A tiny single-cherry glyph for inline ornamentation (like a bullet). */
export function CherryGlyph({ className = "", size = 14, variant = "rose" }: CherryProps) {
  const isRose = variant === "rose";
  const fruitTop = isRose ? "oklch(0.78 0.16 18)" : "oklch(0.85 0.13 60)";
  const fruitDeep = isRose ? "oklch(0.5 0.18 22)" : "oklch(0.6 0.15 55)";
  const stem = isRose ? "oklch(0.55 0.10 110)" : "oklch(0.6 0.10 90)";
  const gid = `cgGrad-${variant}-${Math.random().toString(36).slice(2, 7)}`;

  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <radialGradient id={gid} cx="35%" cy="32%" r="70%">
          <stop offset="0%" stopColor={fruitTop} />
          <stop offset="100%" stopColor={fruitDeep} />
        </radialGradient>
      </defs>
      <path d="M12 3 C 11 8, 8 11, 8 14" fill="none" stroke={stem} strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="8" cy="17" r="5" fill={`url(#${gid})`} />
      <ellipse cx="6.5" cy="15.5" rx="1.3" ry="0.8" fill="oklch(0.98 0.04 30 / 70%)" />
    </svg>
  );
}
