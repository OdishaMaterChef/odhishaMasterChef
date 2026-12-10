"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRightIcon, CloseIcon } from "./Icons";

// Same 5 photos in one row as before (like the design)
const photos = [
  { src: "/images/flaming-skillet.webp", title: "Fire & Flavour" },
  { src: "/images/golden-fish-curry.webp", title: "Odia Fish Curry" },
  { src: "/images/thali-feast.webp", title: "Serving Tradition" },
  { src: "/images/rustic-fish-curry.webp", title: "Rustic Flavours" },
  { src: "/images/team.webp", title: "Our Culinary Team" },
];

export default function GalleryGrid() {
  const [active, setActive] = useState(null); // index of the open photo, or null

  const close = useCallback(() => setActive(null), []);
  const step = useCallback((d) => setActive((i) => (i === null ? i : (i + d + photos.length) % photos.length)), []);

  // keyboard controls + lock page scroll while the lightbox is open
  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  return (
    <>
      <div data-reveal-group className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-5 lg:gap-5">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Open photo: ${p.title}`}
            className={`group relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand text-left shadow-[0_12px_28px_-14px_rgba(43,26,18,0.5)] ring-2 ring-gold/50 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-16px_rgba(125,21,24,0.55)] hover:ring-2 hover:ring-gold-light focus-visible:ring-4 focus-visible:ring-gold-light focus-visible:outline-none ${
              i === photos.length - 1 ? "col-span-2 aspect-[3/2] md:col-span-1 md:aspect-[4/3]" : ""
            }`}
          >
            <Image
              src={p.src}
              alt={p.title}
              fill
              sizes={i === photos.length - 1 ? "(min-width: 768px) 20vw, 100vw" : "(min-width: 768px) 20vw, 50vw"}
              className="object-cover object-top transition duration-700 ease-out group-hover:scale-110"
            />
            {/* inner frame for a polished, framed-photo look */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-xl border border-white/0 transition duration-300 group-hover:border-white/40" />
            {/* caption slides up on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <p className="font-display text-lg font-bold text-white drop-shadow">{p.title}</p>
              <span className="mt-1.5 block h-0.5 w-10 rounded-full bg-gold-light" />
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[active].title}
          onClick={close}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <figure className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[70vh] w-full overflow-hidden rounded-2xl">
              <Image src={photos[active].src} alt={photos[active].title} fill sizes="100vw" className="object-contain" />
            </div>
            <figcaption className="mt-4 flex items-center justify-between gap-4 text-white">
              <span>
                <span className="font-display text-2xl font-bold">{photos[active].title}</span>
              </span>
              <span className="text-sm text-white/70">
                {active + 1} / {photos.length}
              </span>
            </figcaption>

            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute top-[35vh] left-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-maroon sm:-left-5"
            >
              <ArrowRightIcon className="h-5 w-5 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute top-[35vh] right-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-maroon sm:-right-5"
            >
              <ArrowRightIcon className="h-5 w-5" />
            </button>
          </figure>

          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-maroon"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>
      )}
    </>
  );
}
