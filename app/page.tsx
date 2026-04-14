import LenisProvider from "./components/LenisProvider";
import { LightboxProvider } from "./components/Lightbox";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import USPSection from "./components/USPSection";
import MenuSection from "./components/MenuSection";
import FullMenuSection from "./components/FullMenuSection";
import InfoSection from "./components/InfoSection";
import FAQSection from "./components/FAQSection";
import SocialProof from "./components/SocialProof";
import Footer from "./components/Footer";
// import MobileFooter from "./components/MobileFooter";

export default function Home() {
  return (
    <LightboxProvider>
    <LenisProvider>
      {/* Sticky top navbar */}
      <Navbar />

      <main className="pb-20 md:pb-0">
        {/* Hero — full-screen immersive */}
        <Hero />

        {/* Why Bru Lab — 3 USPs */}
        <USPSection />

        {/* Menu — warm bento grid highlights */}
        <MenuSection />

        {/* Full menu — all items by category */}
        <FullMenuSection />

        {/* Info & Fasilitas — jam operasional + amenities */}
        <InfoSection />

        {/* Social proof — marquee + gallery */}
        <SocialProof />

        {/* FAQ — targeted at WFC audience */}
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile sticky CTA */}
      {/* <MobileFooter /> */}
    </LenisProvider>
    </LightboxProvider>
  );
}
