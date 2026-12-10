import Image from "next/image";
import { categories } from "@/lib/site";
import { BulbIcon, ChefHatIcon, LeafIcon, UtensilsIcon } from "./Icons";

const icons = { leaf: LeafIcon, utensils: UtensilsIcon, bulb: BulbIcon };

export default function Categories() {
  return (
    <section id="categories" className="relative mt-6">
      {/* green band with curved top and bottom edges */}
      <svg aria-hidden="true" viewBox="0 0 1440 70" preserveAspectRatio="none" className="relative -mb-px block h-10 w-full sm:h-14">
        <path d="M0 70V40Q720 -26 1440 40V70Z" className="fill-forest" />
        <path d="M0 40Q720 -26 1440 40" fill="none" className="stroke-gold-light" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="relative overflow-hidden bg-gradient-to-b from-forest to-forest-dark pt-8 pb-16 lg:pt-10 lg:pb-20">
      {/* soft gold glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_20%,rgba(242,201,76,0.10),transparent_35%),radial-gradient(circle_at_88%_80%,rgba(242,201,76,0.08),transparent_35%)]" />

      <div className="site-container relative">
        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <ChefHatIcon className="h-11 w-11 text-gold-light" strokeWidth={1.5} />
          <p className="mt-2 flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-gold-light uppercase sm:text-sm">
            <span className="hidden h-px w-16 bg-gold-light/70 sm:block" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-light" />
            Competition Categories
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-light" />
            <span className="hidden h-px w-16 bg-gold-light/70 sm:block" />
          </p>
          <h2 className="mt-3 font-display text-4xl leading-tight font-bold text-paper sm:text-5xl xl:text-6xl">
            Showcase Your{" "}
            <span className="relative inline-block text-gold-light italic">
              <span className="shimmer-gold">Culinary Skills</span>
              <svg aria-hidden="true" viewBox="0 0 300 16" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-3 w-full text-saffron">
                <path d="M2 12C90 2 210 0 298 8" pathLength="1" className="draw-path" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div data-reveal-group className="mt-14 grid gap-7 md:grid-cols-3">
          {categories.map((c) => {
            const Icon = icons[c.icon];
            return (
              <article
                key={c.title}
                className="group relative overflow-hidden rounded-2xl border-2 border-gold-light/60 bg-paper shadow-[0_22px_44px_-18px_rgba(0,0,0,0.55)] transition duration-300 hover:-translate-y-2 hover:border-gold-light hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.65),0_0_0_4px_rgba(242,201,76,0.25)]"
              >
                {/* photo */}
                <div className="btn-shine relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    quality={90}
                    sizes="(min-width: 1440px) 480px, (min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  {/* cream arch with gold edge between photo and text */}
                  <svg aria-hidden="true" viewBox="0 0 400 44" preserveAspectRatio="none" className="absolute -bottom-px left-0 h-9 w-full">
                    <path d="M0 44V24C110 4 290 4 400 24V44Z" className="fill-paper" />
                    <path d="M0 24C110 4 290 4 400 24" fill="none" className="stroke-gold" strokeWidth="3" />
                  </svg>
                </div>

                {/* text */}
                <div className="relative px-6 pt-2 pb-8 text-center">
                  <span className="mx-auto -mt-12 mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-forest-light to-forest-dark text-gold-light shadow-lg ring-4 ring-paper transition duration-500 group-hover:scale-110 group-hover:rotate-[360deg]">
                    <Icon className="h-8 w-8" strokeWidth={1.6} />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-forest-dark sm:text-3xl">{c.title}</h3>
                  <p className="mx-auto mt-2 max-w-[16rem] text-base leading-snug text-ink/75">{c.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      </div>
      <svg aria-hidden="true" viewBox="0 0 1440 70" preserveAspectRatio="none" className="relative -mt-px block h-10 w-full rotate-180 sm:h-14">
        <path d="M0 70V40Q720 -26 1440 40V70Z" className="fill-forest-dark" />
        <path d="M0 40Q720 -26 1440 40" fill="none" className="stroke-gold-light" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
    </section>
  );
}
