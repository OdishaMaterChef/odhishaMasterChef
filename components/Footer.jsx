import Image from "next/image";
import { navLinks, registerUrl, site } from "@/lib/site";
import { PatternBand } from "./Decor";
import {
  ChevronRightIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  YoutubeIcon,
} from "./Icons";

const socials = [
  { label: "Instagram: Odisha Master Chef", href: site.social.instagram, icon: InstagramIcon, cls: "hover:text-[#d6249f]" },
  { label: "Facebook: Saikh Firoz", href: site.social.facebook, icon: FacebookIcon, cls: "hover:text-[#1877f2]" },
  { label: "YouTube: Odisha Master Chef", href: site.social.youtube, icon: YoutubeIcon, cls: "hover:text-[#ff0000]" },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-cream">
      {/* faint temple silhouettes in the bottom corners */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-8 left-0 hidden h-56 w-80 opacity-[0.12] lg:block">
        <Image src="/images/temple-engraving.webp" alt="" fill sizes="320px" className="object-contain object-left-bottom" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute right-0 bottom-8 hidden h-56 w-80 -scale-x-100 opacity-[0.12] lg:block">
        <Image src="/images/temple-engraving.webp" alt="" fill sizes="320px" className="object-contain object-left-bottom" />
      </div>

      <div className="site-container relative grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-gold/40 lg:py-14">
        {/* Brand */}
        <div className="flex flex-col items-center text-center lg:pr-8">
          <Image src="/images/logo-gold.webp" alt="Odisha Master Chef logo" width={1000} height={489} quality={90} sizes="224px" className="h-auto w-56" />
          <p className="mt-2 font-display text-4xl leading-[1.05] font-bold text-maroon">
            Odisha
            <br />
            Master Chef
          </p>
          <p className="mt-4 rounded-full border-2 border-gold-light px-5 py-1.5 text-xs font-semibold tracking-[0.3em] text-ink uppercase sm:text-sm">
            Competition {site.edition}
          </p>
        </div>

        {/* Quick links */}
        <div className="lg:px-10">
          <h3 className="text-xl font-bold text-maroon after:mt-2 after:block after:h-1 after:w-12 after:rounded-full after:bg-gold-light sm:text-2xl">Quick Links</h3>
          <ul className="mt-5 space-y-2.5 text-base">
            {navLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="group inline-flex items-center gap-1.5 text-ink/80 transition hover:text-maroon">
                  <ChevronRightIcon className="h-4 w-4 text-ink/60 transition group-hover:translate-x-0.5 group-hover:text-maroon" /> {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={registerUrl} className="group inline-flex items-center gap-1.5 text-lg font-bold text-maroon">
                <ChevronRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" /> Register
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:px-10">
          <h3 className="text-xl font-bold text-maroon after:mt-2 after:block after:h-1 after:w-12 after:rounded-full after:bg-gold-light sm:text-2xl">Contact Us</h3>
          <ul className="mt-5 space-y-4 text-base text-ink/80">
            <li>
              <a href={`tel:${site.phoneE164}`} className="flex items-center gap-3 transition hover:text-maroon">
                <PhoneIcon className="h-5 w-5 shrink-0 text-maroon" /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all transition hover:text-maroon">
                <MailIcon className="h-5 w-5 shrink-0 text-maroon" /> {site.email}
              </a>
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 transition hover:text-maroon">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
                <span>
                  {site.venue},
                  {site.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </a>
            </li>
          </ul>
        </div>

        {/* Follow */}
        <div className="lg:pl-10">
          <h3 className="text-xl font-bold text-maroon after:mt-2 after:block after:h-1 after:w-12 after:rounded-full after:bg-gold-light sm:text-2xl">Follow Us</h3>
          <div className="mt-5 flex items-center gap-6">
            {socials.map(({ label, href, icon: Icon, cls }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className={`text-maroon transition hover:-translate-y-0.5 hover:scale-110 ${cls}`}
              >
                <Icon className="h-9 w-9" />
              </a>
            ))}
          </div>
          <a
            href={site.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-5 rounded-2xl border-2 border-gold-light/80 bg-paper p-3 pr-6 shadow-[0_10px_24px_-14px_rgba(201,154,46,0.7)] transition hover:-translate-y-0.5 hover:border-gold hover:shadow-lg"
          >
            <Image src="/images/youtube-qr-chef.webp" alt="QR code for the Odisha Master Chef YouTube channel" width={112} height={112} className="h-28 w-28 rounded-xl" />
            <span className="text-base leading-snug text-ink/80 sm:text-lg">
              <span className="block text-xl leading-tight font-bold text-maroon sm:text-2xl">
                Scan to
                <br />
                Subscribe
              </span>
              YouTube channel
            </span>
          </a>
        </div>
      </div>

      <PatternBand className="relative" />
      <div className="relative bg-maroon-dark">
        <div className="site-container flex flex-col items-center justify-between gap-2 py-4 text-center text-sm text-white/90 sm:flex-row sm:text-left">
          <p>© {site.edition} Odisha Master Chef. All Rights Reserved.</p>
          <p>Proudly Celebrating Odia Cuisine &amp; Culinary Talent</p>
        </div>
      </div>
    </footer>
  );
}
