"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { navLinks, registerUrl, site } from "@/lib/site";
import {
  CalendarIcon,
  ChefHatIcon,
  ChevronRightIcon,
  CloseIcon,
  FacebookIcon,
  InstagramIcon,
  MenuIcon,
  PhoneIcon,
  StarIcon,
  TrophyIcon,
  UtensilsIcon,
  WhatsappIcon,
  YoutubeIcon,
} from "./Icons";

const linkIcons = { Home: ChefHatIcon, About: StarIcon, Competition: TrophyIcon, Gallery: UtensilsIcon, Contact: PhoneIcon };
const socials = [
  { label: "Instagram", href: site.social.instagram, icon: InstagramIcon },
  { label: "Facebook", href: site.social.facebook, icon: FacebookIcon },
  { label: "YouTube", href: site.social.youtube, icon: YoutubeIcon },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // sidebar open: lock page scroll, close on Esc, put focus on the close button
  const closeRef = useRef(null);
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
    <>
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cream/90 shadow-[0_6px_24px_-12px_rgba(43,26,18,0.25)] backdrop-blur-md" : "bg-cream/70 backdrop-blur-sm"
      }`}
    >
      <nav className="site-container flex h-16 items-center justify-between lg:h-20">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Image src="/images/logo-gold.webp" alt="Odisha Master Chef logo" width={1000} height={489} quality={90} sizes="120px" className="h-10 w-auto lg:h-14" priority />
          <span className="font-display text-lg leading-[1.02] font-bold text-maroon lg:text-2xl">
            Odisha
            <br />
            Master Chef
          </span>
        </Link>

        <ul className="hidden items-center gap-1 rounded-full border border-white bg-white/90 p-1.5 shadow-[0_8px_24px_-12px_rgba(43,26,18,0.3)] md:flex lg:gap-3">
          {navLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                onClick={() => setActive(l.label)}
                className={`block rounded-full px-4 py-2 text-sm font-medium transition-colors lg:px-6 lg:text-base ${
                  active === l.label
                    ? "bg-gradient-to-b from-maroon-light to-maroon text-white shadow-md shadow-maroon/30"
                    : "text-ink/85 hover:bg-maroon/10 hover:text-maroon"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={registerUrl}
            className="shine-loop hidden items-center gap-2 rounded-full bg-gradient-to-b from-maroon-light to-maroon px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-maroon/30 transition hover:-translate-y-0.5 hover:to-maroon-dark sm:inline-flex lg:px-7 lg:py-3 lg:text-base"
          >
            Register Now
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="rounded-xl border border-gold/40 bg-white/80 p-2 text-maroon shadow-sm transition active:scale-95 md:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

    </header>

    {/* Mobile sidebar. Rendered outside the header: the header's backdrop blur would trap a fixed child. */}
    <div className={`fixed inset-0 z-[70] overflow-hidden md:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      {/* dimmed backdrop */}
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close menu"
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-ink/55 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`absolute inset-y-0 right-0 flex h-[100dvh] w-[86%] max-w-sm flex-col overflow-x-clip overflow-y-auto overscroll-contain bg-gradient-to-b from-paper via-cream to-[#f6ead3] text-ink shadow-[-20px_0_50px_rgba(43,26,18,0.25)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* gold edge + soft glow */}
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-gold-light via-gold to-maroon" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold-light/30 blur-3xl" />
        </span>

        {/* top: logo + close */}
        <div className="relative flex items-center justify-between px-5 pt-4 sm:px-6 sm:pt-5">
          <Image src="/images/logo-gold.webp" alt="" width={1000} height={489} sizes="112px" className="h-11 w-auto" />
          <button
            ref={closeRef}
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-white/70 text-maroon transition hover:rotate-90 hover:bg-maroon hover:text-white"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
        <div className="relative px-5 pt-3 sm:px-6">
          <p className="font-display text-2xl leading-tight font-bold">
            Odisha <span className="text-maroon italic">Master Chef</span>
          </p>
          <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/80 px-3 py-1 text-xs font-semibold tracking-wide text-maroon">
            <CalendarIcon className="h-4 w-4" /> {site.auditionDate} · {site.auditionTime}
          </p>
        </div>

        {/* links: slide in one after another */}
        <ul className="relative mt-5 flex flex-col gap-1 px-3 sm:px-4">
          {navLinks.map((l, i) => {
            const Icon = linkIcons[l.label] ?? ChevronRightIcon;
            const isActive = active === l.label;
            return (
              <li
                key={l.label}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                className={`transition duration-500 ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
              >
                <a
                  href={l.href}
                  onClick={() => {
                    setActive(l.label);
                    setOpen(false);
                  }}
                  className={`group flex items-center gap-3.5 rounded-2xl px-3 py-2.5 text-base font-medium transition sm:text-lg ${
                    isActive ? "bg-white text-maroon shadow-[0_8px_20px_-12px_rgba(125,21,24,0.45)] ring-1 ring-gold/50" : "text-ink/85 hover:bg-white/70 hover:text-maroon"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                      isActive ? "bg-gradient-to-b from-maroon-light to-maroon text-white" : "bg-gold-light/30 text-maroon group-hover:bg-maroon group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="flex-1">{l.label}</span>
                  <ChevronRightIcon className="h-4 w-4 opacity-50 transition group-hover:translate-x-1 group-hover:opacity-100" />
                </a>
              </li>
            );
          })}
        </ul>

        {/* register */}
        <div className="relative px-5 pt-5 sm:px-6">
          <a
            href={registerUrl}
            onClick={() => setOpen(false)}
            className="shine-loop flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-maroon-light to-maroon px-5 py-3.5 text-base font-bold text-white shadow-lg shadow-maroon/30"
          >
            Register Now
          </a>
        </div>

        {/* contact + socials */}
        <div className="relative mt-auto px-5 pt-6 pb-6 sm:px-6 sm:pb-8">
          <div className="h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <a href={`tel:${site.phoneE164}`} className="flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-2.5 font-medium text-ink ring-1 ring-gold/40 transition hover:ring-maroon/40">
              <PhoneIcon className="h-4 w-4 text-maroon" /> Call us
            </a>
            <a
              href={`https://wa.me/${site.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-3 py-2.5 font-medium text-white shadow-sm transition hover:brightness-105"
            >
              <WhatsappIcon className="h-4 w-4" /> WhatsApp
            </a>
          </div>
          <div className="mt-5 flex items-center justify-center gap-4">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-white/70 text-maroon transition hover:bg-maroon hover:text-white"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </aside>
    </div>
    </>
  );
}
