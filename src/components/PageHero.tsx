import type { ReactNode } from "react";
import type { Photo as PhotoType } from "@/content/site";
import Photo from "./Photo";

/**
 * Hero plein écran des pages intérieures. Reprend les attributs de la Hero
 * d'accueil : Motion.tsx l'ouvre au chargement puis l'épingle, et la feuille
 * de contenu qui suit glisse par-dessus.
 */
export default function PageHero({
  photo,
  title,
  lead,
  note,
  children,
  position = "center",
}: {
  photo: PhotoType;
  title: string[];
  lead: string;
  note?: string;
  children?: ReactNode;
  position?: string;
}) {
  return (
    <section
      data-hero
      className="on-dark relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-brand-deep text-white"
    >
      <div data-hero-media className="absolute inset-0 -z-10 overflow-hidden">
        <div data-hero-scroll className="absolute inset-0">
          <div data-hero-img className="absolute inset-0">
            <Photo photo={photo} sizes="100vw" priority className={position} />
          </div>
        </div>
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,#073d40_8%,rgb(7_61_64/0.82)_42%,rgb(7_61_64/0.25)_78%,rgb(7_61_64/0.45))]"
        />
      </div>

      <div data-hero-dim aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-[#04282a] opacity-0" />

      <div data-hero-content className="container-page relative z-10 flex h-full flex-col justify-end pb-10 pt-[150px] lg:pb-16">
        <h1 data-hero-title className="display max-w-[14ch]">
          {title.map((line, i) => (
            <span key={line} className={`block ${i === title.length - 1 ? "text-sage-btn" : ""}`}>
              {line}
            </span>
          ))}
        </h1>
        <div className="mt-7 grid gap-7 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div data-hero-fade>
            <p className="max-w-xl text-[16px] leading-relaxed text-white/85 lg:text-[18px]">{lead}</p>
            {note && <p className="mt-3 text-[13px] text-white/70">{note}</p>}
          </div>
          {children && (
            <div data-hero-fade className="flex flex-col gap-3 sm:flex-row">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
