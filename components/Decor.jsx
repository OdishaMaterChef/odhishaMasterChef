// Decorative pieces: Konark-style chakra, section headings, Odia-inspired border.

export function Chakra({ className = "", spokes = 24 }) {
  const lines = Array.from({ length: spokes }, (_, i) => {
    const a = (i * 2 * Math.PI) / spokes;
    return (
      <line
        key={i}
        x1={50 + 12 * Math.cos(a)}
        y1={50 + 12 * Math.sin(a)}
        x2={50 + 40 * Math.cos(a)}
        y2={50 + 40 * Math.sin(a)}
      />
    );
  });
  const beads = Array.from({ length: 48 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 48;
    return <circle key={i} cx={50 + 45 * Math.cos(a)} cy={50 + 45 * Math.sin(a)} r="0.9" fill="currentColor" />;
  });
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true" className={className}>
      <circle cx="50" cy="50" r="48" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="42" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="40" strokeWidth="0.6" />
      {beads}
      <g strokeWidth="1">{lines}</g>
      <circle cx="50" cy="50" r="12" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="7" strokeWidth="1" />
      <circle cx="50" cy="50" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function SectionHeading({ children, tone = "dark", className = "" }) {
  const color = tone === "light" ? "text-paper" : "text-forest";
  const line = tone === "light" ? "bg-gold-light/70" : "bg-forest/60";
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <span className={`hidden h-px w-10 sm:block sm:w-16 ${line}`} />
      <span className={`h-1.5 w-1.5 rotate-45 ${line}`} />
      <h2 className={`text-center text-sm font-semibold tracking-[0.3em] uppercase sm:text-base ${color}`}>
        {children}
      </h2>
      <span className={`h-1.5 w-1.5 rotate-45 ${line}`} />
      <span className={`hidden h-px w-10 sm:block sm:w-16 ${line}`} />
    </div>
  );
}

export function Eyebrow({ children, className = "" }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-maroon uppercase ${className}`}>
      {children}
      <span className="h-px w-8 bg-maroon/60" />
    </p>
  );
}

// Soft brush-like wave used on the edges of coloured bands.
// `color` is a Tailwind text-* class; the wave is filled with currentColor.
export function Wave({ flip = false, color = "text-forest" }) {
  return (
    <svg
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`relative block h-8 w-full sm:h-12 ${color} ${flip ? "-mt-px rotate-180" : "-mb-px"}`}
    >
      <path fill="currentColor" d="M0 4Q720 80 1440 4V60H0Z" />
    </svg>
  );
}

// Repeating triangle band, inspired by Odia textile borders.
export function PatternBand({ className = "" }) {
  return <div aria-hidden="true" className={`pattern-band h-8 w-full ${className}`} />;
}

// Laurel branch (gold accents around headings and the trophy)
export function Laurel({ className = "" }) {
  // simple laurel branch
  const leaves = Array.from({ length: 7 }, (_, i) => {
    const y = 15 + i * 12;
    return (
      <g key={i}>
        <ellipse cx={22 - i * 0.6} cy={y} rx="7" ry="3.2" transform={`rotate(-35 ${22 - i * 0.6} ${y})`} />
        <ellipse cx={34 + i * 0.4} cy={y + 5} rx="7" ry="3.2" transform={`rotate(35 ${34 + i * 0.4} ${y + 5})`} />
      </g>
    );
  });
  return (
    <svg viewBox="0 0 56 110" aria-hidden="true" className={className} fill="currentColor">
      <path d="M28 4c-2 30-2 70 4 104" stroke="currentColor" strokeWidth="1.6" fill="none" />
      {leaves}
    </svg>
  );
}

// Flowing curved divider between two sections, with a double gold line along the curve.
// `top` is the colour above the curve, `bottom` the colour below it.
export function WaveDivider({ top = "#fbf5e9", bottom = "#f5e8cf", className = "" }) {
  const curve = "M0 46C200 84 420 6 720 30S1220 74 1440 18";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={`relative -my-px block h-12 w-full sm:h-16 lg:h-20 ${className}`}
      style={{ backgroundColor: top }}
    >
      <path d={`${curve}V90H0Z`} fill={bottom} />
      <path d={curve} fill="none" stroke="#f2c94c" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      <path d="M0 56C200 94 420 16 720 40S1220 84 1440 28" fill="none" stroke="#c99a2e" strokeWidth="1.2" opacity="0.55" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
