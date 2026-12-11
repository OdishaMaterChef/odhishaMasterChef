"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { registerUrl, site } from "@/lib/site";
import { CalendarIcon, CloseIcon, MapPinIcon } from "./Icons";

const DELAY_MS = 20000;

// Ticket outline (same as the About timeline)
function TicketIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <g transform="rotate(-45 12 12)">
        <path d="M3 7h18v3.5a1.5 1.5 0 0 0 0 3V17H3v-3.5a1.5 1.5 0 0 0 0-3Z" />
        <path d="M15 7v2M15 11v2M15 15v2" />
      </g>
    </svg>
  );
}

function Row({ icon: Icon, children }) {
  return (
    <li className="flex items-center gap-3 sm:gap-4">
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center sm:h-12 sm:w-12">
        <span className="absolute inset-1.5 rotate-45 rounded-lg border border-gold/40 bg-gradient-to-br from-[#fdf0e2] to-[#f7dfc8]" />
        <Icon className="relative h-5 w-5 text-maroon sm:h-6 sm:w-6" strokeWidth={1.6} />
      </span>
      <div className="min-w-0 text-left">{children}</div>
    </li>
  );
}

// Audition details popup: opens 20 seconds after the home page loads, every time.
export default function AuditionPopup() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  // opens 20 seconds after every page load (refresh included)
  useEffect(() => {
    const t = window.setTimeout(() => setOpen(true), DELAY_MS);
    return () => window.clearTimeout(t);
  }, []);

  // while open: lock scroll, Esc closes, focus the close button
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      className={`fixed inset-0 z-[80] flex items-center justify-center overflow-hidden p-4 transition duration-300 ${
        open ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
      }`}
      aria-hidden={!open}
    >
      {/* backdrop */}
      <button type="button" tabIndex={-1} aria-label="Close" onClick={() => setOpen(false)} className="absolute inset-0 bg-ink/60 backdrop-blur-[3px]" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="audition-popup-title"
        inert={!open}
        className={`relative max-h-[calc(100dvh-2rem)] w-full max-w-[22rem] overflow-y-auto overflow-x-clip rounded-3xl sm:max-w-md border-2 border-gold-light/70 bg-paper text-center shadow-[0_30px_80px_-20px_rgba(43,26,18,0.6)] transition duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          open ? "translate-y-0 scale-100" : "translate-y-6 scale-95"
        }`}
      >
        {/* header band */}
        <div className="relative overflow-hidden bg-gradient-to-b from-maroon-light to-maroon-dark px-5 pt-5 pb-9 sm:px-6 sm:pt-6 sm:pb-10">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(242,201,76,0.28),transparent_60%)]" />
          <button
            ref={closeRef}
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="absolute top-3 right-3 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-gold-light/50 text-gold-light transition hover:rotate-90 hover:bg-gold-light hover:text-maroon"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
          <Image src="/images/logo-gold.webp" alt="" width={1000} height={489} sizes="128px" className="relative mx-auto h-auto w-20 sm:w-28" />
          <p className="relative mt-2 text-[10px] font-semibold tracking-[0.3em] text-gold-light uppercase sm:mt-3 sm:text-[11px]">Auditions are open</p>
          <h2 id="audition-popup-title" className="relative mt-1 font-display text-[1.45rem] leading-tight font-bold text-white sm:text-3xl">
            Odisha Master Chef <span className="shimmer-gold text-gold-light italic">{site.edition}</span>
          </h2>
        </div>
        {/* curved edge */}
        <svg aria-hidden="true" viewBox="0 0 400 24" preserveAspectRatio="none" className="-mt-6 block h-6 w-full">
          <path d="M0 24V0Q200 40 400 0V24Z" className="fill-paper" />
        </svg>

        <div className="px-5 pt-1 pb-5 sm:px-8 sm:pt-2 sm:pb-6">
          <ul className="space-y-2.5 sm:space-y-3">
            <Row icon={CalendarIcon}>
              <p className="text-base font-bold text-ink sm:text-lg">
                Audition:{" "}
                <span className="ml-1 inline-block rounded-md bg-gradient-to-b from-maroon-light to-maroon px-2 py-0.5 text-white">{site.auditionDate}</span>
              </p>
              <p className="mt-0.5 text-[13px] text-ink/70 sm:text-sm">Timing: {site.auditionTime}</p>
            </Row>
            <Row icon={MapPinIcon}>
              <p className="text-base leading-tight font-bold sm:text-lg">
                <span className="text-maroon">Venue:</span> <span className="text-ink">{site.venue}</span>
              </p>
              <p className="mt-0.5 text-[13px] leading-snug text-ink/70 sm:text-sm">{site.addressLines.join(" ")}</p>
            </Row>
            <Row icon={TicketIcon}>
              <p className="text-base font-bold text-ink sm:text-lg">
                Audition Fee:{" "}
                <span className="ml-1 inline-block rounded-md bg-gradient-to-b from-maroon-light to-maroon px-2 py-0.5 text-white">{site.auditionFee}</span>
              </p>
              <p className="text-[13px] text-ink/70 sm:text-sm">({site.auditionFeeNote})</p>
            </Row>
          </ul>

          <a
            href={registerUrl}
            onClick={() => setOpen(false)}
            className="shine-loop mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-forest-light to-forest-dark px-5 py-3 text-[15px] font-bold whitespace-nowrap sm:mt-6 sm:px-6 sm:py-3.5 sm:text-base text-white shadow-lg shadow-forest/30 ring-2 ring-gold-light/60 transition hover:-translate-y-0.5"
          >
            Fill the Registration Form
          </a>
          <button type="button" onClick={() => setOpen(false)} className="mt-3 text-sm font-medium text-ink/60 underline-offset-4 hover:text-maroon hover:underline">
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
