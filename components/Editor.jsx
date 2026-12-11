import Image from "next/image";
import { ChefHatIcon, MapPinIcon, MegaphoneIcon } from "./Icons";

// Small gold corner flourish for the photo frame
function Corner({ className = "" }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={`absolute h-9 w-9 text-gold-light ${className}`} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M2 30V8a6 6 0 0 1 6-6h22" />
      <path d="M8 22V12a4 4 0 0 1 4-4h10" strokeWidth="1.4" opacity="0.8" />
      <circle cx="8" cy="8" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Editor() {
  return (
    <section id="editor" className="relative overflow-hidden bg-cream pt-4 pb-16 lg:pb-20">
      <div className="site-container relative grid items-center gap-12 md:grid-cols-[0.85fr_1.15fr]">
        {/* Photo in an ornate gold frame, like the official ID card */}
        <div className="relative mx-auto w-64 sm:w-72 lg:w-80">
          <span aria-hidden="true" className="absolute -inset-6 rounded-[2rem] bg-gold-light/25 blur-2xl" />
          <div className="relative rounded-2xl bg-gradient-to-br from-[#fde58f] via-gold to-[#b8861b] p-2 shadow-[0_25px_50px_-20px_rgba(125,21,24,0.45)]">
            <div className="relative rounded-xl bg-paper p-2">
              {/* background-removed portrait standing on a warm gold glow */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[radial-gradient(circle_at_50%_35%,#fff3d6_0%,#fde58f_30%,#f2c94c_62%,#c99a2e_100%)] ring-2 ring-gold/60">
                <Image
                  src="/images/saikh-ismail-cutout.webp"
                  alt="Saikh Ismail, Editor of Odisha Master Chef"
                  fill
                  quality={90}
                  sizes="(min-width: 1024px) 320px, 288px"
                  className="object-contain object-bottom drop-shadow-[0_10px_18px_rgba(43,26,18,0.35)]"
                />
              </div>
              <Corner className="-top-1 -left-1" />
              <Corner className="-top-1 -right-1 -scale-x-100" />
              <Corner className="-bottom-1 -left-1 -scale-y-100" />
              <Corner className="-right-1 -bottom-1 -scale-100" />
            </div>
          </div>
          {/* role ribbon */}
          <span className="absolute -bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-md bg-gradient-to-b from-[#fde58f] via-gold-light to-gold px-6 py-1.5 text-sm font-bold tracking-[0.25em] whitespace-nowrap text-maroon-dark uppercase shadow-lg shadow-gold/40 ring-1 ring-white/60">
            Editor
          </span>
        </div>

        {/* Text */}
        <div className="md:pr-4 lg:pr-10">
          <div className="flex justify-center md:justify-start">
            <div className="inline-flex flex-col items-center">
              <ChefHatIcon className="h-11 w-11 text-gold" strokeWidth={1.5} />
              <p className="mt-2 flex items-center gap-4 text-xs font-semibold tracking-[0.3em] text-maroon uppercase sm:text-sm">
                <span className="h-px w-12 bg-gold" /> Meet the editor <span className="h-px w-12 bg-gold" />
              </p>
            </div>
          </div>
          <h2 className="mt-3 text-center font-display text-5xl leading-none font-bold text-ink sm:text-6xl md:text-left xl:text-7xl">
            Saikh{" "}
            <span className="relative inline-block text-maroon">
              Ismail
              <svg aria-hidden="true" viewBox="0 0 300 16" preserveAspectRatio="none" className="absolute -bottom-4 left-0 h-3 w-full text-gold">
                <path d="M2 12C90 2 210 0 298 8" pathLength="1" className="draw-path" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </span>
          </h2>

          <div className="mt-8 flex justify-center md:justify-start">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-gold-light to-saffron px-5 py-2 text-lg font-bold text-ink shadow-md shadow-gold/30 sm:text-xl">
              <MegaphoneIcon className="h-6 w-6" strokeWidth={1.8} /> Editor
            </span>
          </div>

          <p className="mt-7 max-w-xl border-l-4 border-gold pl-5 text-lg leading-relaxed text-ink/85 sm:text-xl">
            As Editor of Odisha Master Chef 2026, Saikh Ismail brings the stories, moments and flavours of the competition
            to audiences across Odisha.
          </p>

          <div className="mt-7 flex justify-center md:justify-start">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-paper px-5 py-2.5 text-lg font-semibold text-ink shadow-sm">
              <MapPinIcon className="h-6 w-6 text-maroon" /> Bhubaneswar • Odisha
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
