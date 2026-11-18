import Header from "@/components/Header";
import SkipLink from "@/components/SkipLink";
import Hero from "@/components/Hero";
import InsuranceMarquee from "@/components/InsuranceMarquee";
import Statement from "@/components/Statement";
import Specialties from "@/components/Specialties";
import ClinicPreview from "@/components/ClinicPreview";
import KeyFigures from "@/components/KeyFigures";
import Location from "@/components/Location";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import IntroCurtain from "@/components/IntroCurtain";
import { services } from "@/content/site";

const serviceNames = services.map((s) => s.name);

export default function Home() {
  return (
    <>
      <IntroCurtain />
      <SkipLink />
      <Header />
      <main id="contenu">
        <Hero />
        {/* Le contenu glisse par-dessus la Hero épinglée */}
        <div className="sheet relative z-10 rounded-t-[28px] bg-page lg:rounded-t-[44px]">
          <InsuranceMarquee />
          <Statement />
          {/* Noms des services en lignes géantes qui glissent en sens opposés (décoratif) */}
          <div aria-hidden className="overflow-hidden py-12 lg:py-20">
            <p data-drift className="drift-line">{serviceNames.slice(0, 6).join(" · ")} ·</p>
            <p data-drift="right" className="drift-line mt-2 text-brand-deep/80">
              {serviceNames.slice(6).join(" · ")} ·
            </p>
          </div>
          <Specialties />
          <ClinicPreview />
          <KeyFigures />
          <Location />
          <Faq />
          <Footer />
        </div>
      </main>
      <Motion />
    </>
  );
}
