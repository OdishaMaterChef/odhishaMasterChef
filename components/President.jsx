import Image from "next/image";
import { ChefHatIcon, MapPinIcon } from "./Icons";

// Temple/mehrab style arch used to frame the portrait (objectBoundingBox units: 0..1)
const ARCH =
  "M0,0.92 L0,0.33 C0,0.21 0.11,0.15 0.22,0.14 C0.31,0.13 0.38,0.09 0.43,0.045 C0.47,0.012 0.5,0 0.5,0 " +
  "C0.5,0 0.53,0.012 0.57,0.045 C0.62,0.09 0.69,0.13 0.78,0.14 C0.89,0.15 1,0.21 1,0.33 L1,0.92 " +
  "C1,0.965 0.965,1 0.92,1 L0.08,1 C0.035,1 0,0.965 0,0.92 Z";

function LaurelSprig({ flip = false }) {
  return (
    <svg viewBox="0 0 16 24" aria-hidden="true" className={`h-5 w-4 text-gold-light ${flip ? "-scale-x-100" : ""}`} fill="currentColor">
      <path d="M11 23C6 19 4 13 6 2" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="8.5" cy="5" rx="1.6" ry="3.2" transform="rotate(25 8.5 5)" />
      <ellipse cx="4.2" cy="9" rx="1.6" ry="3.2" transform="rotate(-35 4.2 9)" />
      <ellipse cx="8" cy="11.5" rx="1.6" ry="3.2" transform="rotate(30 8 11.5)" />
      <ellipse cx="4.6" cy="15.5" rx="1.6" ry="3.2" transform="rotate(-40 4.6 15.5)" />
      <ellipse cx="9" cy="18" rx="1.6" ry="3.2" transform="rotate(35 9 18)" />
    </svg>
  );
}

export default function President() {
  return (
    <section id="president" className="relative overflow-hidden bg-cream pt-6 pb-12 lg:pt-8 lg:pb-16">
      {/* clip-path definition for the arch frame */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="president-arch" clipPathUnits="objectBoundingBox">
            <path d={ARCH} />
          </clipPath>
        </defs>
      </svg>


      <div className="site-container relative grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr]">
        {/* Text */}
        <div className="md:pl-4 lg:pl-10">
          {/* chef hat centred above the eyebrow */}
          <div className="flex justify-center md:justify-start">
            <div className="inline-flex flex-col items-center">
              <ChefHatIcon className="h-11 w-11 text-gold" strokeWidth={1.5} />
              <p className="mt-2 flex items-center gap-4 text-xs font-semibold tracking-[0.3em] text-maroon uppercase sm:text-sm">
                <span className="h-px w-12 bg-gold" /> Meet the president <span className="h-px w-12 bg-gold" />
              </p>
            </div>
          </div>
          <h2 className="mt-3 text-center font-display text-5xl leading-none font-bold text-ink sm:text-6xl md:text-left xl:text-7xl">
            Saikh{" "}
            <span className="relative inline-block text-maroon">
              Samsul
              <svg aria-hidden="true" viewBox="0 0 300 16" preserveAspectRatio="none" className="absolute -bottom-4 left-0 h-3 w-full text-gold">
                <path d="M2 12C90 2 210 0 298 8" pathLength="1" className="draw-path" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </span>
          </h2>

          <div className="mt-8 flex justify-center md:justify-start">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-maroon-light to-maroon px-5 py-2 text-lg font-bold text-white shadow-md shadow-maroon/30 sm:text-xl">
              <LaurelSprig /> President &amp; Organizer <LaurelSprig flip />
            </span>
          </div>

          <p className="mt-7 max-w-xl border-l-4 border-gold pl-5 text-lg leading-relaxed text-ink/85 sm:text-xl">
            As President and Organizer of Odisha Master Chef, Saikh Samsul leads the planning and running of the competition
            from Bhubaneswar, working alongside Chef Firoz to bring Odisha&apos;s culinary talent to a bigger stage.
          </p>

          <div className="mt-7 flex justify-center md:justify-start">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-paper px-5 py-2.5 text-lg font-semibold text-ink shadow-sm">
              <MapPinIcon className="h-6 w-6 text-maroon" /> Bhubaneswar • Odisha
            </span>
          </div>
        </div>

        {/* Portrait in a gold-bordered arch with a maroon backdrop */}
        <div className="relative order-first mx-auto aspect-[4/5] w-72 sm:w-80 md:order-last lg:w-[24rem]">
          <div className="absolute inset-0 drop-shadow-[0_25px_35px_rgba(125,21,24,0.35)]">
            {/* gold border */}
            <div
              className="absolute inset-0 bg-[linear-gradient(160deg,#fde58f_0%,#d9a521_45%,#f2c94c_70%,#b8861b_100%)]"
              style={{ clipPath: "url(#president-arch)" }}
            />
            {/* maroon backdrop + photo */}
            <div
              className="absolute inset-[10px] bg-[radial-gradient(circle_at_50%_35%,#b02a2e_0%,#7d1518_60%,#5a0d10_100%)]"
              style={{ clipPath: "url(#president-arch)" }}
            >
              <Image
                src="/images/saikh-samsul-cutout.webp"
                alt="Saikh Samsul, President and Organizer of Odisha Master Chef"
                fill
                quality={90}
                sizes="(min-width: 1024px) 384px, 320px"
                className="object-contain object-bottom drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)]"
              />
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
