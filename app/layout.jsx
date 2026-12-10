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

export const metadata = {
  title: "Odisha Master Chef 2026 | The Ultimate Kitchen Battle",
  description:
    "Odisha Master Chef 2026, presented by Mandi Darbar 2.0. A state-level culinary competition celebrating Odia cuisine. Free audition on December 15 at Mandi Darbar 2.0, IIIT Square, Bhubaneswar.",
  keywords: ["Odisha Master Chef", "Odia food", "cooking competition", "Bhubaneswar", "Mandi Darbar", "Chef Firoz"],
  openGraph: {
    title: "Odisha Master Chef 2026",
    description: "The Ultimate Kitchen Battle. Free audition on December 15 in Bhubaneswar.",
    images: ["/images/hero-panorama.webp"],
    type: "website",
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
