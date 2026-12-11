import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

// Absolute base for share links (og:image etc.). Set SITE_URL=https://www.yourdomain.com
// in Vercel once the domain is live; until then Vercel's production domain is used.
const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const shareTitle = "Odisha Master Chef 2026 | The Ultimate Kitchen Battle";
const shareDescription =
  "Free audition on 15 December, 9 AM – 12 PM at Mandi Darbar 2.0, IIIT Square, Bhubaneswar. Register now!";

// The share image comes from app/opengraph-image.jpg (+ .alt.txt), so it is not listed here.
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: shareTitle,
  description:
    "Odisha Master Chef 2026, presented by Mandi Darbar 2.0. A state-level culinary competition celebrating Odia cuisine. Free audition on December 15 at Mandi Darbar 2.0, IIIT Square, Bhubaneswar.",
  keywords: ["Odisha Master Chef", "Odia food", "cooking competition", "Bhubaneswar", "Mandi Darbar", "Chef Firoz"],
  applicationName: "Odisha Master Chef",
  openGraph: {
    title: shareTitle,
    description: shareDescription,
    siteName: "Odisha Master Chef",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
