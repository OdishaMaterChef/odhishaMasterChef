import Image from "next/image";
import { registerUrl } from "@/lib/site";
import { Laurel } from "./Decor";
import { ChefHatIcon } from "./Icons";

export default function Cta() {
  return (
    <section className="site-container pb-16">
      <div className="relative grid items-center overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_50%_40%,#2d6346_0%,#1f4a33_45%,#143524_100%)] shadow-2xl shadow-forest/30 ring-2 ring-gold-light/70 md:grid-cols-[1fr_1.4fr_1fr]">

        {/* Background-removed bowl on banana leaf */}
        <div className="relative h-64 md:h-full md:min-h-80">
          <Image
            src="/images/cta-fish-curry-bowl.webp"
            alt="Odia fish curry with chickpeas in a clay bowl on a banana leaf"
            fill
            sizes="(min-width: 768px) 30vw, 100vw"
            className="float-y object-contain p-4 drop-shadow-[0_18px_24px_rgba(0,0,0,0.5)] md:p-5"
          />
        </div>

        {/* Centre copy */}
        <div className="relative px-6 py-10 text-center sm:px-8">
          <div aria-hidden="true" className="flex items-center justify-center gap-3">
            <span className="h-0.5 w-12 bg-gold-light/80 sm:w-20" />
            <ChefHatIcon className="h-9 w-9 text-gold-light" strokeWidth={1.5} />
            <span className="h-0.5 w-12 bg-gold-light/80 sm:w-20" />
          </div>
          <div className="mt-1 flex items-center justify-center gap-2 sm:gap-4">
            <Laurel className="h-14 shrink-0 text-gold-light sm:h-20" />
            <h2 className="font-display leading-tight font-bold">
              <span className="block text-4xl text-white sm:text-5xl">Be the Next</span>
              <span className="relative mt-1 inline-block text-3xl text-gold-light italic sm:text-4xl lg:whitespace-nowrap xl:text-[2.6rem]">
                <span className="shimmer-gold">Odisha Master Chef!</span>
                <svg aria-hidden="true" viewBox="0 0 300 10" preserveAspectRatio="none" className="absolute -bottom-3 left-[12%] h-2.5 w-[76%] text-saffron">
                  <path d="M2 8C90 1 210 1 298 6" pathLength="1" className="draw-path" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
            <Laurel className="h-14 shrink-0 -scale-x-100 text-gold-light sm:h-20" />
          </div>
          <p className="mx-auto mt-7 max-w-md text-lg text-white/90">
            Register now for the audition and take your culinary skills to the biggest stage in Odisha.
          </p>
          <a
            href={registerUrl}
            className="shine-loop mt-7 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-[#fde58f] via-gold-light to-saffron px-10 py-4 text-lg font-bold text-forest-dark shadow-lg shadow-black/30 ring-2 ring-[#fde58f]/60 transition hover:-translate-y-0.5 hover:brightness-105"
          >
            Register Now
          </a>
        </div>

        {/* Golden temple engraving */}
        <div className="relative hidden h-full min-h-72 md:block">
          <Image
            src="/images/temple-engraving.webp"
            alt=""
            fill
            sizes="30vw"
            className="object-contain object-bottom px-2 pb-4"
          />
        </div>
      </div>
    </section>
  );
}
