import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { seoKeywords, siteUrl } from "@/lib/seo";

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

const shareTitle = "Odisha Master Chef 2026 | The Ultimate Kitchen Battle";
const shareDescription =
  "Free audition on 15 December, 9 AM – 12 PM at Mandi Darbar 2.0, IIIT Square, Bhubaneswar. Register now!";

// Optional Google Search Console code (server env, not secret): GOOGLE_SITE_VERIFICATION=xxxx
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;

// The share image comes from app/opengraph-image.jpg (+ .alt.txt), so it is not listed here.
// Canonical URLs are set per page (app/page.jsx, app/register/page.jsx).
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: shareTitle,
  description:
    "Odisha Master Chef 2026, presented by Mandi Darbar 2.0. A state-level cooking competition celebrating Odia cuisine. Free audition on 15 December, 9 AM – 12 PM at Mandi Darbar 2.0, IIIT Square, Bhubaneswar.",
  keywords: seoKeywords,
  applicationName: "Odisha Master Chef",
  authors: [{ name: "Odisha Master Chef" }],
  creator: "Odisha Master Chef",
  publisher: "Mandi Darbar 2.0",
  category: "food",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  ...(googleVerification && { verification: { google: googleVerification } }),
  openGraph: {
    title: shareTitle,
    description: shareDescription,
    url: "/",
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

export const viewport = {
  themeColor: "#7d1518",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
