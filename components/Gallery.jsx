import Image from "next/image";
import { Laurel } from "./Decor";
import { ChefHatIcon, QuoteIcon } from "./Icons";
import GalleryGrid from "./GalleryGrid";

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 sm:py-20">
      <div className="site-container">
        {/* Heading: chef hat between lines, laurels around the title, gold swoosh under the subtitle */}
        <div className="text-center">
          <div aria-hidden="true" className="flex items-center justify-center gap-4">
            <span className="h-px w-20 bg-maroon/60 sm:w-48" />
            <ChefHatIcon className="h-11 w-11 text-gold" strokeWidth={1.5} />
            <span className="h-px w-20 bg-maroon/60 sm:w-48" />
          </div>
          <div className="mt-1 flex items-center justify-center gap-3 sm:gap-6">
            <Laurel className="h-12 shrink-0 text-gold sm:h-16" />
            <h2 className="font-display text-4xl font-bold text-ink sm:text-5xl lg:text-6xl">
              Glimpses &amp; <span className="text-maroon">Inspiration</span>
            </h2>
            <Laurel className="h-12 shrink-0 -scale-x-100 text-gold sm:h-16" />
          </div>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink/75">
            Moments of fire, flavour and passion from Odisha&apos;s kitchens.
          </p>
          <svg aria-hidden="true" viewBox="0 0 300 12" className="mx-auto mt-1 h-3 w-64 text-saffron sm:w-80">
            <path d="M4 9C90 2 210 2 296 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>

        <GalleryGrid />

        {/* Testimonial: green quote panel with a curved gold edge, temple sketch on cream at the right */}
        <figure className="relative mt-14 overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-br from-forest-light to-forest-dark shadow-[0_18px_40px_-22px_rgba(43,26,18,0.5)] md:bg-none md:bg-cream">
          {/* temple sketch on the cream side */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] md:block">
            <Image
              src="/images/temple-sketch-cutout.webp"
              alt=""
              fill
              quality={90}
              sizes="48vw"
              className="object-contain object-right-bottom px-4 pt-4 pb-2 drop-shadow-[0_6px_10px_rgba(120,70,20,0.18)]"
            />
          </div>

          {/* green panel with a curved right edge and gold lines (desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-[66%] md:block"
          >
            <defs>
              <linearGradient id="testimonial-green" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#2d6346" />
                <stop offset="1" stopColor="#143524" />
              </linearGradient>
            </defs>
            <path d="M0 0H92C84 34 82 70 70 100H0Z" fill="url(#testimonial-green)" />
            <path d="M92 0C84 34 82 70 70 100" fill="none" stroke="#f2c94c" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            <path d="M95 0C87 34 85 70 73 100" fill="none" stroke="#c99a2e" strokeWidth="1.2" vectorEffect="non-scaling-stroke" opacity="0.7" />
          </svg>

          <blockquote className="relative flex items-center gap-5 px-6 py-9 sm:gap-8 sm:px-10 sm:py-12 md:min-h-[17rem] md:max-w-[56%] lg:min-h-[19rem]">
            <QuoteIcon className="h-12 w-12 shrink-0 self-start text-gold-light sm:h-16 sm:w-16" />
            <span aria-hidden="true" className="hidden w-px self-stretch bg-gold-light/50 sm:block" />
            <div>
              <p className="font-display text-xl leading-snug text-paper italic sm:text-2xl lg:text-3xl">
                &ldquo;A perfect platform to showcase Odisha&apos;s culinary talent on a bigger stage.&rdquo;
              </p>
              <footer className="mt-5 flex items-center gap-3 text-base font-medium text-paper/85">
                <span className="h-0.5 w-8 bg-gold-light" /> Previous Participant
              </footer>
            </div>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
