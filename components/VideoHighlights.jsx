import Image from "next/image";
import { site } from "@/lib/site";
import { ChefHatIcon, GiftIcon, PlayIcon, TrophyIcon, UsersIcon } from "./Icons";

const highlights = [
  { icon: ChefHatIcon, line1: "Showcase", line2: "Your Skills", color: "text-forest" },
  { icon: TrophyIcon, line1: "Compete with", line2: "Top Talent", color: "text-gold" },
  { icon: UsersIcon, line1: "Learn from", line2: "Industry Experts", color: "text-forest" },
  { icon: GiftIcon, line1: "Win Recognition", line2: "& Exciting Prizes", color: "text-gold" },
];

// Odia textile motif (gold diamonds on cream) used along the curved edge of the video image
const textile =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18'%3E%3Crect width='18' height='18' fill='%23fbf1de'/%3E%3Cpath d='M9 2.5 15.5 9 9 15.5 2.5 9Z' fill='none' stroke='%231f4a33' stroke-width='1.3'/%3E%3Cpath d='M9 6.5 11.5 9 9 11.5 6.5 9Z' fill='%23c99a2e'/%3E%3C/svg%3E\")";

// Video image bulges into the green panel: three stacked ellipse clips (pattern, gold line, photo)
const clipPattern = "ellipse(100% 80% at 0% 50%)";
const clipGold = "ellipse(calc(100% - 22px) calc(80% - 4px) at 0% 50%)";
const clipPhoto = "ellipse(calc(100% - 27px) calc(80% - 5px) at 0% 50%)";

export default function VideoHighlights() {
  return (
    <section id="video" className="site-container relative z-10 mt-10 lg:mt-16">
      {/* Event video card */}
      <a
        href={site.eventVideoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_75%_40%,#2d6346_0%,#1f4a33_50%,#143524_100%)] shadow-2xl shadow-forest/30 ring-2 ring-gold-light/70"
      >
        {/* curved textile strip + gold line behind the photo (desktop) */}
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[56%] md:block" style={{ backgroundImage: textile, clipPath: clipPattern }} />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[56%] bg-gold-light md:block" style={{ clipPath: clipGold }} />

        {/* photo: full width on mobile, clipped to the curve on desktop */}
        <div className="relative aspect-video md:absolute md:inset-y-0 md:left-0 md:aspect-auto md:w-[56%] md:[clip-path:var(--clip)]" style={{ "--clip": clipPhoto }}>
          <Image
            src="/images/flaming-skillet.webp"
            alt="Flames rising from a skillet in a professional kitchen"
            fill
            sizes="(min-width: 768px) 56vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/15" />
          <span className="absolute top-1/2 left-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-b from-forest-light to-forest-dark text-white shadow-[0_10px_30px_rgba(0,0,0,0.45)] ring-4 ring-gold-light transition duration-300 group-hover:scale-110">
            <span className="absolute inset-0 rounded-full ring-4 ring-gold-light/50 motion-safe:animate-ping" />
            <PlayIcon className="relative ml-1 h-8 w-8" />
          </span>
        </div>

        {/* copy */}
        <div className="relative px-7 py-9 sm:px-10 md:ml-[56%] md:py-12 md:pr-8 md:pl-4">
          <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.25em] text-gold-light uppercase">
            <PlayIcon className="h-5 w-5 rounded border border-gold-light p-0.5" /> Event Video
            <span className="h-px w-16 bg-gold-light/60" />
          </p>
          <h2 className="mt-4 font-display leading-tight font-bold">
            <span className="block text-3xl text-white sm:text-4xl">Experience the</span>
            <span className="relative mt-1 inline-block text-3xl text-gold-light italic sm:text-4xl lg:whitespace-nowrap">
              <span className="shimmer-gold">Odisha Master Chef</span>
              <svg aria-hidden="true" viewBox="0 0 300 10" preserveAspectRatio="none" className="absolute -bottom-3 left-[10%] h-2.5 w-[75%] text-saffron">
                <path d="M2 8C90 1 210 1 298 6" pathLength="1" className="draw-path" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="mt-7 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
            A glimpse of the competition, flavors and passion that bring Odisha&apos;s culinary talent together.
          </p>
          <span className="btn-shine mt-7 inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-[#fde58f] via-gold-light to-saffron px-7 py-3.5 text-base font-bold text-forest-dark shadow-lg shadow-black/30 ring-2 ring-[#fde58f]/60 transition group-hover:-translate-y-0.5 group-hover:brightness-105">
            <PlayIcon className="h-4 w-4" /> Watch Event Video
          </span>
        </div>
      </a>

      {/* Highlights strip */}
      <ul data-reveal-group className="mt-8 grid grid-cols-1 gap-y-1 rounded-3xl border-2 border-gold-light/60 bg-gradient-to-b from-paper to-[#fbf1df] px-4 py-4 shadow-[0_14px_34px_-16px_rgba(31,74,51,0.35)] sm:grid-cols-2 lg:grid-cols-4 lg:px-6 lg:py-5">
        {highlights.map(({ icon: Icon, line1, line2, color }, i) => (
          <li key={line1} className="group relative flex items-center gap-4 px-4 py-3 lg:justify-center">
            {/* short vertical divider between items (desktop) */}
            {i > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-0 hidden h-16 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-gold/60 to-transparent lg:block"
              />
            )}
            <span className="relative flex h-16 w-16 shrink-0 items-center justify-center">
              <span className="absolute inset-1 rotate-45 rounded-2xl bg-gradient-to-br from-[#fdf0d0] to-[#f6e2b4] shadow-[0_8px_18px_-10px_rgba(201,154,46,0.8)] transition duration-300 group-hover:rotate-[60deg]" />
              <Icon className={`relative h-9 w-9 ${color} transition duration-300 group-hover:scale-110`} strokeWidth={1.6} />
            </span>
            <span className="text-base leading-snug font-bold text-forest-dark sm:text-lg">
              {line1}
              <br />
              {line2}
            </span>
          </li>
        ))}
      </ul>

      {/* ornament */}
      <div aria-hidden="true" className="mt-8 flex items-center justify-center gap-3">
        <span className="h-0.5 w-24 bg-gradient-to-r from-transparent to-forest/60 sm:w-48" />
        <span className="h-3.5 w-3.5 rotate-45 border-2 border-gold bg-gold-light/40" />
        <span className="h-0.5 w-24 bg-gradient-to-l from-transparent to-forest/60 sm:w-48" />
      </div>
    </section>
  );
}
