import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegistrationForm from "@/components/RegistrationForm";
import { site } from "@/lib/site";
import { CalendarIcon, ChefHatIcon, MapPinIcon, PhoneIcon, StarIcon, UsersIcon, WhatsappIcon } from "@/components/Icons";

const registerTitle = `Register | Odisha Master Chef ${site.edition}`;
const registerShareDescription =
  "Audition registrations are open! Free audition on 15 December, 9 AM – 12 PM at Mandi Darbar 2.0, Bhubaneswar. Fill the form now.";

// Share image comes from app/register/opengraph-image.jpg (+ .alt.txt).
export const metadata = {
  title: registerTitle,
  description:
    "Register for the free Odisha Master Chef 2026 audition on 15 December, 9 AM – 12 PM at Mandi Darbar 2.0, IIIT Square, Bhubaneswar.",
  alternates: { canonical: "/register" },
  openGraph: {
    title: registerTitle,
    description: registerShareDescription,
    url: "/register",
    siteName: "Odisha Master Chef",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: registerTitle,
    description: registerShareDescription,
  },
};

const steps = [
  { no: "01", icon: UsersIcon, title: "Who can apply", text: "Professional chefs, culinary students and food enthusiasts." },
  { no: "02", icon: ChefHatIcon, title: "What to prepare", text: "Share your speciality cuisine and proposed competition dish." },
  { no: "03", icon: StarIcon, title: "What happens next", text: "Our team will contact registered participants with the next steps." },
];

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main className="paper-bg">
        {/* Green banner */}
        <section className="relative overflow-hidden bg-gradient-to-b from-forest to-forest-dark text-center">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(242,201,76,0.16),transparent_55%)]" />
          <div className="site-container relative pt-5 pb-12 sm:pt-10 sm:pb-24">
            <Image
              src="/images/logo-gold.webp"
              alt=""
              width={1000}
              height={489}
              quality={90}
              sizes="176px"
              priority
              className="mx-auto mb-3 h-auto w-24 drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)] sm:mb-4 sm:w-44"
            />
            <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.3em] text-gold-light uppercase sm:text-sm">
              <span className="h-px w-8 bg-gold-light/70 sm:w-14" /> Cook • Create • Compete
              <span className="h-px w-8 bg-gold-light/70 sm:w-14" />
            </p>
            <h1 className="mt-3 font-display text-[2rem] leading-tight font-bold text-paper sm:mt-4 sm:text-5xl lg:text-6xl">
              Ready to take <span className="shimmer-gold text-gold-light italic">the heat?</span>
            </h1>
            <p className="mx-auto mt-4 hidden max-w-2xl text-base leading-relaxed text-paper/85 sm:block sm:text-lg">
              Showcase your creativity, skill and passion for food. Complete the form with your details and tell us what
              makes your cooking unique.
            </p>
            <p className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 rounded-full border-2 border-gold-light/70 bg-white/5 px-5 py-2 text-[13px] sm:mt-6 sm:px-6 sm:py-2.5 font-semibold text-gold-light sm:text-base">
              <span className="inline-flex items-center gap-2">
                <CalendarIcon className="h-5 w-5" /> {site.auditionDateFull} · {site.auditionTime}
              </span>
              <span aria-hidden="true" className="hidden h-5 w-px bg-gold-light/50 sm:block" />
              <span className="inline-flex items-center gap-2">
                <MapPinIcon className="h-5 w-5" /> {site.venue}, Bhubaneswar
              </span>
            </p>
          </div>
          <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px block h-8 w-full sm:h-12">
            <path d="M0 60V30Q720 -20 1440 30V60Z" className="fill-cream" />
            <path d="M0 30Q720 -20 1440 30" fill="none" className="stroke-gold-light" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>
        </section>

        <section className="site-container grid gap-8 pt-6 pb-20 sm:pt-10 lg:grid-cols-[22rem_1fr] lg:gap-10">
          {/* Info column */}
          <aside className="order-2 space-y-5 lg:order-1 lg:sticky lg:top-28 lg:self-start">
            {steps.map(({ no, icon: Icon, title, text }) => (
              <div key={no} className="flex gap-4 rounded-2xl border border-gold/35 bg-paper p-5 shadow-sm">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-forest-light to-forest-dark text-gold-light">
                  <Icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">{no}</p>
                  <p className="font-display text-lg font-bold text-ink">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/75">{text}</p>
                </div>
              </div>
            ))}

            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-maroon to-maroon-dark p-6 text-white shadow-lg shadow-maroon/25">
              <p className="relative font-display text-2xl font-bold">Need help?</p>
              <ul className="relative mt-3 space-y-3 text-sm text-white/90">
                <li className="flex gap-3">
                  <CalendarIcon className="h-5 w-5 shrink-0 text-gold-light" /> Audition: {site.auditionDateFull}, {site.auditionTime}
                </li>
                <li className="flex gap-3">
                  <MapPinIcon className="h-5 w-5 shrink-0 text-gold-light" />
                  <span>
                    {site.venue}, {site.addressLines.join(" ")}
                  </span>
                </li>
                <li>
                  <a href={`tel:${site.phoneE164}`} className="flex gap-3 hover:text-gold-light">
                    <PhoneIcon className="h-5 w-5 shrink-0 text-gold-light" /> {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${site.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex gap-3 hover:text-gold-light"
                  >
                    <WhatsappIcon className="h-5 w-5 shrink-0 text-gold-light" /> Chat on WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </aside>

          {/* Form card */}
          <div id="form" className="order-1 scroll-mt-20 lg:order-2 lg:scroll-mt-28 rounded-2xl border-2 border-gold-light/60 bg-paper p-4 shadow-[0_24px_50px_-24px_rgba(31,74,51,0.45)] sm:rounded-3xl sm:p-8 lg:p-10">
            <h2 className="font-display text-[1.7rem] leading-tight font-bold text-ink sm:text-4xl">
              Participant <span className="text-maroon">registration</span>
            </h2>
            <p className="mt-2 text-sm text-ink/70 sm:text-base">
              Register for Odisha Master Chef Competition {site.edition}. Fields marked <span className="text-maroon">*</span> are
              required.
            </p>
            <div className="mt-6 sm:mt-8">
              <RegistrationForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
