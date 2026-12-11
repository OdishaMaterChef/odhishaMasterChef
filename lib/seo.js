// Server-side SEO helpers (used by metadata, sitemap, robots and JSON-LD).
import { site } from "./site";

// Live domain. SITE_URL (server env, not secret) can override it, e.g. for a staging domain.
export const siteUrl = (process.env.SITE_URL || "https://www.odishamasterchef.shop").replace(/\/+$/, "");

export const seoKeywords = [
  "Odisha Master Chef",
  "Odisha Master Chef 2026",
  "Odisha MasterChef audition",
  "cooking competition Odisha",
  "cooking competition Bhubaneswar",
  "chef competition Bhubaneswar",
  "Odia food",
  "Odia cuisine",
  "free cooking audition",
  "Mandi Darbar 2.0",
  "Chef Firoz",
];

// Structured data for Google: organisation, website and the audition event.
export function homeJsonLd() {
  const orgId = `${siteUrl}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        url: siteUrl,
        logo: `${siteUrl}/icon.png`,
        email: site.email,
        telephone: site.phoneE164,
        sameAs: [site.social.youtube],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${site.name} ${site.edition}`,
        inLanguage: "en-IN",
        publisher: { "@id": orgId },
      },
      {
        "@type": "Event",
        name: `${site.name} ${site.edition} – Free Audition`,
        description: `State-level cooking competition celebrating Odia cuisine, presented by ${site.presenter}. Free audition on ${site.auditionDateFull}, ${site.auditionTime}.`,
        startDate: "2026-12-15T09:00:00+05:30",
        endDate: "2026-12-15T12:00:00+05:30",
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        isAccessibleForFree: true,
        image: [`${siteUrl}/opengraph-image.jpg`, `${siteUrl}/images/hero-panorama.webp`],
        location: {
          "@type": "Place",
          name: site.venue,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Near IIIT College, IIIT Square, Gothapatana",
            addressLocality: "Bhubaneswar",
            addressRegion: "Odisha",
            addressCountry: "IN",
          },
        },
        organizer: { "@id": orgId },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `${siteUrl}/register`,
        },
      },
    ],
  };
}

// JSON for a <script type="application/ld+json">, with "<" escaped so it can't close the tag.
export function toJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
