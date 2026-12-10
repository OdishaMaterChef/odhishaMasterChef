import Image from "next/image";
import { Laurel } from "./Decor";
import { CertificateIcon, ChefHatIcon, CrownIcon, GiftIcon, MegaphoneIcon } from "./Icons";

// Curved cap for the maroon band: an Odia-textile pattern strip between two gold lines.
// The SVG keeps its aspect ratio (h-auto), so the pattern never stretches.
function Cap({ id, flip = false, motif = "#7d1518" }) {
  const outer = "M0 70 Q720 -40 1440 70";
  const inner = "M0 94 Q720 -16 1440 94";
  return (
    <svg
      viewBox="0 0 1440 120"
      aria-hidden="true"
      className={`relative block h-auto w-full ${flip ? "-mt-px rotate-180" : "-mb-px"}`}
    >
      <defs>
        <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#fbf1de" />
          <path d="M11 3 19 11 11 19 3 11Z" fill="none" stroke={motif} strokeWidth="1.6" />
          <path d="M11 8 14 11 11 14 8 11Z" fill={motif} />
          <circle cx="0" cy="0" r="1.6" fill={motif} />
          <circle cx="22" cy="0" r="1.6" fill={motif} />
          <circle cx="0" cy="22" r="1.6" fill={motif} />
          <circle cx="22" cy="22" r="1.6" fill={motif} />
        </pattern>
        <linearGradient id={`${id}-gold`} x1="0" x2="1">
          <stop offset="0" stopColor="#c99a2e" />
          <stop offset="0.5" stopColor="#f6d77a" />
          <stop offset="1" stopColor="#c99a2e" />
        </linearGradient>
      </defs>
      <path d={`${outer} V94 Q720 -16 0 94 Z`} fill={`url(#${id})`} />
      <path d={`${inner} V120 H0 Z`} className="fill-maroon" />
      <path d={outer} fill="none" stroke={`url(#${id}-gold)`} strokeWidth="4" />
      <path d={inner} fill="none" stroke={`url(#${id}-gold)`} strokeWidth="5" />
    </svg>
  );
}

function Award({ icon: Icon, title, sub, boldSub = true }) {
  return (
    <div className="group flex w-full max-w-md items-center gap-5 rounded-2xl border border-gold-light/60 bg-gradient-to-br from-white/12 via-maroon/40 to-maroon-dark/50 px-6 py-5 shadow-[0_0_18px_rgba(242,201,76,0.18),inset_0_1px_0_rgba(255,255,255,0.15)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(242,201,76,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] sm:px-8">
      <Icon
        className="h-12 w-12 shrink-0 text-gold-light transition duration-300 group-hover:scale-110 group-hover:text-saffron"
        strokeWidth={1.4}
      />
      <div className="leading-snug">
        <p className="text-xl font-bold text-white sm:text-2xl">{title}</p>
        <p className={boldSub ? "text-xl font-bold text-white sm:text-2xl" : "mt-1 text-base text-white/85 sm:text-lg"}>
          {sub}
        </p>
      </div>
    </div>
  );
}

export default function Awards() {
  return (
    <section id="awards" className="relative">
      <Cap id="awards-cap-top" />

      <div className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_45%,#b3262a_0%,#8a1a1d_45%,#6a1013_100%)] pt-6 pb-10 sm:pb-14">
        {/* temple silhouettes, top left and right */}
        <div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 hidden h-64 w-96 opacity-[0.12] mix-blend-multiply lg:block">
          <Image src="/images/temple-engraving.webp" alt="" fill sizes="384px" className="object-contain object-left-top" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute top-0 right-0 hidden h-64 w-96 -scale-x-100 opacity-[0.12] mix-blend-multiply lg:block">
          <Image src="/images/temple-engraving.webp" alt="" fill sizes="384px" className="object-contain object-left-top" />
        </div>

        <div className="site-container relative">
          {/* Heading: chef hat, laurels, title, ornament */}
          <div className="text-center">
            <ChefHatIcon className="mx-auto h-12 w-12 text-gold-light" strokeWidth={1.5} />
            <div className="mt-2 flex items-center justify-center gap-3 sm:gap-5">
              <Laurel className="h-12 shrink-0 text-gold-light sm:h-16" />
              <h2 className="font-display text-2xl font-semibold tracking-[0.12em] text-paper uppercase sm:text-4xl lg:text-5xl">
                Awards &amp; Recognition
              </h2>
              <Laurel className="h-12 shrink-0 -scale-x-100 text-gold-light sm:h-16" />
            </div>
            <div aria-hidden="true" className="mt-4 flex items-center justify-center gap-2">
              <span className="h-px w-24 bg-gradient-to-r from-transparent to-gold-light sm:w-56" />
              <span className="h-1.5 w-1.5 rotate-45 bg-gold-light" />
              <span className="h-3 w-3 rotate-45 border-2 border-gold-light" />
              <span className="h-1.5 w-1.5 rotate-45 bg-gold-light" />
              <span className="h-px w-24 bg-gradient-to-l from-transparent to-gold-light sm:w-56" />
            </div>
          </div>

          <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
            <div data-reveal-group className="flex flex-col items-center gap-6 lg:order-1 lg:items-end">
              <Award icon={CrownIcon} title="Champion Title" sub="Odisha Master Chef 2026" boldSub={false} />
              <Award icon={CertificateIcon} title="Trophy & Certificate" sub="of Excellence" />
            </div>

            {/* Trophy on a dark pedestal with a glowing ring */}
            <div className="relative mx-auto w-72 pb-4 sm:w-80 lg:order-2 lg:w-96">
              <div className="absolute inset-10 rounded-full bg-gold-light/30 blur-3xl" />
              {/* glowing ring around the pedestal */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 h-12 w-full -translate-x-1/2 glow-pulse rounded-[50%] border-2 border-gold-light/90"
              />
              <span aria-hidden="true" className="absolute bottom-1 left-1/2 h-8 w-3/4 -translate-x-1/2 rounded-[50%] bg-gold-light/40 blur-xl" />
              <div className="float-y relative aspect-[800/619]">
                <Image
                  src="/images/trophy-gold.webp"
                  alt="Odisha Master Chef 2026 golden trophy"
                  fill
                  quality={90}
                  sizes="(min-width: 1024px) 384px, 320px"
                  className="object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.45)]"
                />
              </div>
              {/* dark pedestal slab */}
              <div
                aria-hidden="true"
                className="relative mx-auto -mt-1 h-5 w-[60%] rounded-sm bg-gradient-to-b from-[#4a0b0d] to-[#2a0506] shadow-[0_8px_18px_rgba(0,0,0,0.5)] sm:h-6"
              />
            </div>

            <div data-reveal-group className="flex flex-col items-center gap-6 lg:order-3 lg:items-start">
              <Award icon={MegaphoneIcon} title="Media Coverage" sub="& Recognition" />
              <Award icon={GiftIcon} title="Exciting Prizes" sub="& Opportunities" />
            </div>
          </div>
        </div>
      </div>

      <Cap id="awards-cap-bottom" flip motif="#c99a2e" />
    </section>
  );
}
