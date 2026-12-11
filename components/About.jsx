import Image from "next/image";
import { registerUrl, site } from "@/lib/site";
import { Chakra, PatternBand } from "./Decor";
import { CalendarIcon, ChefHatIcon, MapPinIcon, TrophyIcon, UsersIcon, UtensilsIcon } from "./Icons";

const features = [
  { icon: ChefHatIcon, line1: "Home Cooks", line2: "Welcome" },
  { icon: UsersIcon, line1: "Budding Chefs", line2: "Can Participate" },
  { icon: UtensilsIcon, line1: "Showcase", line2: "Odia Cuisine" },
  { icon: TrophyIcon, line1: "Win Recognition", line2: "& Exciting Rewards" },
];

// Ticket outline icon for the audition fee row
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

// Diamond-shaped icon badge used on the timeline
function Diamond({ icon: Icon }) {
  return (
    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
      <span className="absolute inset-3 rotate-45 rounded-xl border border-gold/40 bg-gradient-to-br from-[#fdf0e2] to-[#f7dfc8] shadow-[0_10px_22px_-12px_rgba(125,21,24,0.45)]" />
      <Icon className="relative h-9 w-9 text-maroon" strokeWidth={1.5} />
    </div>
  );
}

// Dotted connector between two diamonds
function Connector() {
  return (
    <div aria-hidden="true" className="flex w-20 justify-center">
      <span className="flex flex-col items-center">
        <span className="h-2 w-2 rounded-full bg-maroon" />
        <span className="h-5 w-0.5 bg-maroon" />
        <span className="h-2 w-2 rounded-full bg-maroon" />
      </span>
    </div>
  );
}

function Row({ icon, children }) {
  return (
    <div className="flex items-center gap-4 sm:gap-6">
      <Diamond icon={icon} />
      <span aria-hidden="true" className="h-14 w-0.5 shrink-0 bg-maroon/80" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Pill({ children }) {
  return (
    <span className="ml-3 inline-block rounded-lg bg-gradient-to-b from-maroon-light to-maroon px-4 py-0.5 align-middle text-xl font-bold text-white shadow-md shadow-maroon/25 sm:text-2xl">
      {children}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden">
      <div className="site-container grid items-center gap-10 pt-16 pb-14 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:pt-20">
        {/* Thali: bleeds to the left screen edge on desktop and melts into the page */}
        <div className="relative lg:-ml-[calc(max(0px,(100vw_-_1440px)/2)_+_2rem)]">
          <div className="relative aspect-[3/2] w-full">
            <Image
              src="/images/about-thali.webp"
              alt="A traditional Odia thali with rice, dal, saag, prawn curry, chickpea curry and papad in brass bowls on a banana leaf"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover mix-blend-multiply [mask-image:linear-gradient(to_right,black_78%,transparent),linear-gradient(to_bottom,black_82%,transparent)] [mask-composite:intersect]"
            />
          </div>
        </div>

        <div className="relative">

          <p className="flex items-center gap-4 text-xs font-semibold tracking-[0.3em] text-maroon uppercase sm:text-sm">
            <span className="h-0.5 w-14 bg-maroon/70" /> About the competition <span className="h-0.5 w-14 bg-maroon/70" />
          </p>
          <h2 className="relative mt-4 font-display text-4xl leading-[1.08] font-bold text-ink sm:text-5xl xl:text-6xl">
            A Celebration of
            <br />
            <span className="relative inline-block text-maroon">
              Odia Food &amp; Culture
              {/* gold swoosh underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 16"
                preserveAspectRatio="none"
                className="absolute -bottom-4 left-[10%] h-3 w-[75%] text-saffron"
              >
                <path d="M2 12C90 0 210 0 298 10" pathLength="1" className="draw-path" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="mt-9 max-w-xl text-lg leading-relaxed text-ink/80">
            Odisha Master Chef brings together passionate home cooks, budding chefs and culinary professionals to celebrate
            authentic Odia cuisine with a modern twist.
          </p>

          {/* Audition details as a timeline */}
          <div className="mt-9">
            <Row icon={CalendarIcon}>
              <p className="text-xl font-bold text-ink sm:text-2xl">
                Audition:<Pill>{site.auditionDate}</Pill>
              </p>
              <p className="mt-1 text-base text-ink/75 sm:text-lg">Timing: {site.auditionTime}</p>
            </Row>
            <Connector />
            <Row icon={MapPinIcon}>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="group block">
                <span className="block text-xl font-bold sm:text-2xl">
                  <span className="text-maroon">Venue:</span>{" "}
                  <span className="text-ink group-hover:underline">{site.venue}</span>
                </span>
                <span className="mt-1 block text-base leading-snug text-ink/75 sm:text-lg">
                  {site.addressLines[0]}
                  <br />
                  {site.addressLines[1]}
                </span>
              </a>
            </Row>
            <Connector />
            <Row icon={TicketIcon}>
              <p className="text-xl font-bold text-ink sm:text-2xl">
                Audition Fee:<Pill>{site.auditionFee}</Pill>
              </p>
              <p className="mt-1 text-base text-ink/75 sm:text-lg">({site.auditionFeeNote})</p>
            </Row>
          </div>

          <a
            href={registerUrl}
            className="btn-shine mt-8 inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-b from-maroon-light to-maroon px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-maroon/30 transition hover:-translate-y-0.5 hover:to-maroon-dark"
          >
            Fill the Registration Form
          </a>
        </div>
      </div>

      {/* Maroon feature band with a curved gold top edge */}
      <div className="relative">
        <svg aria-hidden="true" viewBox="0 0 1440 70" preserveAspectRatio="none" className="relative -mb-px block h-10 w-full sm:h-14">
          <path d="M0 6Q720 90 1440 6V70H0Z" className="fill-maroon" />
          <path d="M0 6Q720 90 1440 6" fill="none" className="stroke-gold-light" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="relative overflow-hidden bg-gradient-to-b from-maroon to-maroon-dark">
          {/* temple silhouette (left) and chakra (right) */}
          <div className="pointer-events-none absolute bottom-0 left-0 hidden h-32 w-72 lg:block">
            <Image src="/images/temple-engraving.webp" alt="" fill sizes="288px" className="object-contain object-left-bottom opacity-25" />
          </div>
          <Chakra className="pointer-events-none absolute -right-10 -bottom-16 hidden h-56 w-56 text-gold-light/15 lg:block" />

          <div className="site-container relative">
          <ul data-reveal-group className="mx-auto grid max-w-5xl grid-cols-2 gap-y-6 py-8 md:grid-cols-4">
            {features.map(({ icon: Icon, line1, line2 }, i) => (
              <li key={line1} className="group relative flex flex-col items-center gap-2 px-3 text-center">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-1/2 left-0 h-14 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-white/40 to-transparent ${
                      i === 2 ? "hidden md:block" : ""
                    }`}
                  />
                )}
                <Icon
                  className="h-11 w-11 text-gold-light transition duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                  strokeWidth={1.5}
                />
                <span className="text-base leading-snug font-semibold text-white">
                  {line1}
                  <br />
                  {line2}
                </span>
              </li>
            ))}
          </ul>
          </div>
        </div>
        <PatternBand />
      </div>
    </section>
  );
}
