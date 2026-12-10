import Image from "next/image";
import { registerUrl, site } from "@/lib/site";
import { ChefHatIcon, PlayIcon } from "./Icons";

const heroAlt =
  "Chef with arms crossed in front of the Jagannath temple and Konark wheel, with Odia fish curry, rice and saag on banana leaves";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden lg:block lg:min-h-0">
      {/* twinkling gold sparkles (desktop) */}
      {[
        "top-[18%] left-[44%]",
        "top-[32%] left-[52%] [animation-delay:0.8s]",
        "top-[62%] left-[47%] [animation-delay:1.6s]",
        "top-[12%] right-[8%] [animation-delay:0.4s]",
        "top-[46%] left-[38%] [animation-delay:2.2s]",
      ].map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`twinkle pointer-events-none absolute z-20 hidden h-2.5 w-2.5 rotate-45 bg-gold-light shadow-[0_0_14px_rgba(242,201,76,0.95)] lg:block ${pos}`}
        />
      ))}
      {/* Text: stacked above the image on mobile, overlaid on the left of the image on desktop */}
      <div className="site-container relative pt-5 pb-4 sm:pt-8 sm:pb-6 lg:absolute lg:inset-0 lg:z-10 lg:flex lg:items-center lg:py-0">
        <div className="hero-stagger max-w-xl lg:max-w-md xl:max-w-xl">
          <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] whitespace-nowrap text-maroon uppercase sm:gap-4 sm:text-sm sm:tracking-[0.25em]">
            <span className="h-0.5 w-6 bg-maroon/70 sm:w-16" /> {site.presenter} Presents
            <span className="h-0.5 w-6 bg-maroon/70 sm:w-16" />
          </p>

          <h1 className="mt-3 font-display text-[2.6rem] leading-[1.02] font-extrabold text-ink sm:mt-4 sm:text-6xl lg:mt-3 lg:text-6xl xl:text-7xl 2xl:text-[5.5rem]">
            Odisha
            <br />
            Master Chef
            <br />
            <span className="inline-flex items-center gap-4 text-maroon">
              {site.edition}
              {/* gold brush swoosh */}
              <svg aria-hidden="true" viewBox="0 0 160 40" className="h-7 w-24 translate-y-1 text-saffron sm:h-11 sm:w-40">
                <defs>
                  <linearGradient id="hero-swoosh" x1="0" x2="1">
                    <stop offset="0" stopColor="#d9a521" />
                    <stop offset="0.55" stopColor="#f5b82e" />
                    <stop offset="1" stopColor="#f2c94c" stopOpacity="0.6" />
                  </linearGradient>
                </defs>
                {/* tapered brush stroke: thick in the middle, fine at both ends */}
                <path d="M3 31C34 13 92 4 157 11C104 11 55 18 12 35C6 37 1 35 3 31Z" fill="url(#hero-swoosh)" />
                <path d="M26 36C62 24 104 19 146 19" fill="none" stroke="url(#hero-swoosh)" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
              </svg>
            </span>
          </h1>

          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-light to-saffron px-4 py-1.5 shadow-md shadow-gold/30 sm:mt-5 sm:gap-2.5 sm:px-5 sm:py-2 lg:mt-4">
            <ChefHatIcon className="h-5 w-5 text-ink sm:h-6 sm:w-6" strokeWidth={1.6} />
            <span className="text-base font-bold text-ink sm:text-xl">{site.tagline}</span>
          </p>

          <p className="mt-3 max-w-md text-[15px] leading-snug text-ink/80 sm:mt-6 sm:text-lg sm:leading-relaxed lg:mt-5 lg:text-base xl:mt-6 xl:text-lg">
            A state-level culinary competition celebrating the rich flavors of Odisha, home cooking traditions and the next
            generation of culinary talent.
          </p>

          <div className="mt-5 flex flex-nowrap gap-2 sm:mt-8 sm:gap-4 lg:mt-6 xl:mt-8">
            <a
              href={registerUrl}
              className="inline-flex items-center gap-2.5 btn-shine rounded-xl bg-gradient-to-b from-maroon-light to-maroon px-3.5 py-3 text-[13px] font-semibold whitespace-nowrap min-[400px]:px-5 min-[400px]:text-sm sm:px-7 sm:py-4 sm:text-base text-white shadow-lg shadow-maroon/30 transition hover:-translate-y-0.5 hover:to-maroon-dark"
            >
              Register for Audition
            </a>
            <a
              href="#video"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-gold/60 bg-paper/90 px-3.5 py-2.5 text-[13px] font-semibold whitespace-nowrap min-[400px]:px-5 min-[400px]:text-sm sm:px-7 sm:py-3.5 sm:text-base text-ink transition hover:-translate-y-0.5 hover:border-maroon hover:bg-maroon hover:text-white"
            >
              <PlayIcon className="h-3.5 w-3.5 sm:h-5 sm:w-5" /> Watch Trailer
            </a>
          </div>
        </div>
      </div>

      {/* Hero photo: fills the space left under the text on phones/tablets (only the visible
          image is fetched at full size: the other one's `sizes` resolves to 1px) */}
      <div className="relative min-h-52 flex-1 overflow-hidden lg:min-h-0">
        {/* phones/tablets: portrait 4:5 photo (chef, temple and food stacked) */}
        <Image
          src="/images/hero-mobile.webp"
          alt={heroAlt}
          width={1080}
          height={1350}
          priority
          sizes="(max-width: 1023px) 100vw, 1px"
          className="hero-image absolute inset-0 block h-full w-full object-cover object-[50%_45%] lg:hidden"
        />
        {/* desktop: 16:7 panorama, capped so the hero fits in one screen */}
        <Image
          src="/images/hero-panorama.webp"
          alt={heroAlt}
          width={1898}
          height={829}
          priority
          sizes="(min-width: 1024px) 100vw, 1px"
          className="hero-image hidden w-full object-cover lg:block lg:h-[min(calc(100svh_-_5rem),43.68vw)] lg:object-[center_75%]"
        />
        {/* desktop: soft cream wash on the left so the text stays readable */}
        <div className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-cream/80 via-cream/40 to-transparent lg:block" />
        {/* mobile: blend the top edge into the page */}
        <div className="absolute inset-x-0 -top-px h-16 bg-gradient-to-b from-cream via-cream/60 to-transparent lg:hidden" />
        {/* Odia textile zigzag fading out from the bottom-left corner */}
        <div
          aria-hidden="true"
          className="pattern-band absolute bottom-0 left-0 h-7 w-1/2 border-t-0! bg-transparent! [mask-image:linear-gradient(to_right,black,transparent)]"
        />
      </div>
    </section>
  );
}
