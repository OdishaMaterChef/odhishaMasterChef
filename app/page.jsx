import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VideoHighlights from "@/components/VideoHighlights";
import About from "@/components/About";
import Categories from "@/components/Categories";
import Founder from "@/components/Founder";
import President from "@/components/President";
import GeneralSecretary from "@/components/GeneralSecretary";
import Awards from "@/components/Awards";
import Gallery from "@/components/Gallery";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import AuditionPopup from "@/components/AuditionPopup";
import { homeJsonLd, toJsonLd } from "@/lib/seo";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(homeJsonLd()) }} />
      <Navbar />
      <main className="paper-bg">
        <Hero />
        <VideoHighlights />
        <About />
        <Categories />
        <Founder />
        <President />
        <GeneralSecretary />
        <Awards />
        <Gallery />
        <Cta />
      </main>
      <Footer />
      <ScrollReveal />
      <AuditionPopup />
    </>
  );
}
