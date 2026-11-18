import { clinic, photos, tel } from "@/content/site";
import OpenNow from "./OpenNow";
import Photo from "./Photo";

export default function Hero() {
  return (
    <section
      data-hero
      className="on-dark relative isolate h-[100svh] min-h-[660px] overflow-hidden bg-brand-deep text-white"
    >
      {/* Lumière d'ambiance */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_15%_20%,rgb(0_155_169/0.28),transparent_70%),radial-gradient(60%_50%_at_90%_90%,rgb(199_227_208/0.12),transparent_70%)]"
      />

      {/* Image principale : plein cadre sur mobile ; sur desktop, une carte à droite
          (clip-path, .hero-frame) qui s'ouvre jusqu'au plein écran au défilement. */}
      {/* Mobile : la photo occupe la zone sous le menu (visage et blouse entiers) et s'estompe vers le texte. */}
      <div data-hero-media className="hero-frame absolute inset-x-0 top-[96px] -z-10 h-[60svh] overflow-hidden lg:inset-0 lg:z-0 lg:h-auto">
        <div data-hero-scroll className="hero-shift absolute inset-0">
          <div data-hero-img className="absolute inset-0">
            <Photo
              photo={photos.hero}
              sizes="100vw"
              priority
              className="object-[center_top] lg:object-[center_top]"
            />
          </div>
        </div>
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_bottom,#073d40_0%,transparent_16%,transparent_50%,#073d40_96%)] lg:bg-gradient-to-t lg:from-brand-deep/45 lg:via-transparent lg:to-transparent"
        />
      </div>

      {/* Voile assombri au défilement */}
      <div data-hero-dim aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-[#04282a] opacity-0" />

      <div
        data-hero-content
        className="container-page relative z-10 flex h-full flex-col justify-end pb-7 pt-[120px] lg:justify-center lg:pb-12 lg:pt-[116px]"
      >
        <div className="lg:max-w-[54%]">
          <div data-hero-fade>
            <OpenNow />
          </div>
          <h1 data-hero-title className="display mt-6 lg:mt-8">
            {clinic.tagline.map((line, i) => (
              <span key={line} className={`block ${i === 2 ? "text-sage-btn" : ""}`}>
                {line}
              </span>
            ))}
          </h1>
          <p data-hero-fade className="mt-6 max-w-md text-[16px] leading-relaxed text-white/80 lg:mt-8 lg:text-[18px]">
            {clinic.group}. Urgences, consultations et 28 spécialités à Deux-Plateaux, Cocody.
          </p>
          <div data-hero-fade className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-9">
            <a
              data-magnetic
              href={clinic.appointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Prendre rendez-vous
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
            <a data-magnetic href={tel(clinic.phones.emergency)} className="btn btn-emergency">
              Urgences 24h/24
            </a>
          </div>
          <p data-hero-fade className="mt-5 text-[13px] text-white/70">
            Ligne des urgences :{" "}
            <a href={tel(clinic.phones.emergency)} className="font-bold text-white underline-offset-4 hover:underline">
              {clinic.phones.emergency}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
