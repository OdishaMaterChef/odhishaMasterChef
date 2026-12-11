import Image from "next/image";
import { ChefHatIcon, LeafIcon, StarIcon, UsersIcon } from "./Icons";

const pillars = [
  { icon: LeafIcon, label: "Promoting Odia Cuisine" },
  { icon: StarIcon, label: "Nurturing New Talent" },
  { icon: UsersIcon, label: "Building Community" },
];

export default function Founder() {
  return (
    <section id="founder" className="relative overflow-hidden bg-cream">
      {/* clean background: soft gold glow behind the portrait, faint warm glow on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_70%_at_18%_50%,rgba(242,201,76,0.22),transparent_70%),radial-gradient(ellipse_50%_60%_at_85%_30%,rgba(125,21,24,0.05),transparent_70%),linear-gradient(180deg,#fffaf1_0%,#fbf5e9_100%)]"
      />

      <div className="site-container relative grid items-center gap-10 pt-20 pb-16 md:grid-cols-[auto_1fr] md:gap-12 lg:gap-16 lg:pt-24 lg:pb-20">
        {/* Cut-out portrait in a gold circle with a gold ring; the head pops out above the circle */}
        <div className="relative mx-auto mt-10 aspect-square w-72 sm:w-80 lg:w-[26rem]">
          {/* slowly turning dashed ring */}
          <div className="absolute -inset-8 rounded-full border-2 border-dashed border-gold/45 motion-safe:animate-[spin_60s_linear_infinite]" />
          {/* gold sparkles */}
          <span aria-hidden="true" className="absolute -top-4 left-6 h-3 w-3 rotate-45 bg-gold-light shadow-[0_0_12px_rgba(242,201,76,0.9)]" />
          <span aria-hidden="true" className="absolute top-1/3 -right-10 h-2 w-2 rotate-45 bg-saffron" />
          <span aria-hidden="true" className="absolute bottom-10 -left-10 h-2.5 w-2.5 rotate-45 bg-gold" />
          {/* outer gold ring */}
          <div className="absolute -inset-3 rounded-full border-[5px] border-gold-light shadow-[0_25px_50px_-20px_rgba(125,21,24,0.45)]" />
          {/* gold disc with a soft glow */}
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_40%,#fde58f_0%,#f2c94c_38%,#d9a521_72%,#b8861b_100%)]" />
          {/* portrait: taller than the disc, bottom clipped to the disc's lower semicircle */}
          <div className="absolute inset-x-0 bottom-0 h-[128%] overflow-hidden rounded-b-full">
            <Image
              src="/images/founder-cutout.webp"
              alt="Chef Firoz, founder and Managing Director of Odisha Master Chef"
              fill
              quality={90}
              sizes="(min-width: 1024px) 416px, 320px"
              className="object-contain object-bottom drop-shadow-[0_10px_18px_rgba(43,26,18,0.3)]"
            />
          </div>
          {/* floating badge */}
          <span className="absolute -right-2 bottom-6 z-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-maroon-light to-maroon px-4 py-2 text-sm font-semibold tracking-wide text-white shadow-lg shadow-maroon/40 ring-2 ring-gold-light sm:text-base">
            <ChefHatIcon className="h-5 w-5 text-gold-light" strokeWidth={1.8} /> Founder
          </span>
        </div>

        {/* Text, with a gold vertical divider on desktop */}
        <div className="relative md:border-l-2 md:border-gold/70 md:pl-10 lg:pl-14">
          {/* chef hat centred above the eyebrow, same as the President section */}
          <div className="flex justify-center md:justify-start">
            <div className="inline-flex flex-col items-center">
              <ChefHatIcon className="h-11 w-11 text-gold" strokeWidth={1.5} />
              <p className="mt-2 flex items-center gap-4 text-xs font-semibold tracking-[0.35em] text-maroon uppercase sm:text-sm">
                <span className="h-px w-12 bg-gold" /> Meet the founder <span className="h-px w-12 bg-gold" />
              </p>
            </div>
          </div>
          <h2 className="mt-3 font-display text-6xl leading-none font-bold text-ink sm:text-7xl xl:text-8xl">
            Chef{" "}
            <span className="relative inline-block text-maroon">
              Firoz
              <svg aria-hidden="true" viewBox="0 0 300 16" preserveAspectRatio="none" className="absolute -bottom-3 left-[5%] h-3 w-[90%] text-saffron">
                <path d="M2 12C80 2 200 0 298 8" pathLength="1" className="draw-path" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <span className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-gold-light to-saffron px-6 py-2.5 text-lg font-bold text-ink shadow-md shadow-gold/30 sm:text-xl">
            <ChefHatIcon className="h-7 w-7" strokeWidth={1.8} /> Managing Director
          </span>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink/85 sm:text-xl">
            A passionate culinary expert and the visionary behind Odisha Master Chef, Chef Firoz is dedicated to promoting
            Odia cuisine, nurturing new talent and building a vibrant culinary community in Odisha.
          </p>
          <ul className="mt-7 flex flex-wrap gap-3">
            {pillars.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-paper/90 px-4 py-2 text-sm font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-maroon/40 hover:shadow-md sm:text-base"
              >
                <Icon className="h-5 w-5 text-maroon" /> {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

    </section>
  );
}
