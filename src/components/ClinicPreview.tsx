import Link from "next/link";
import { clinic, photos } from "@/content/site";
import Photo from "./Photo";

/** Photo réelle du scanner en pleine largeur : la fenêtre s'ouvre jusqu'au plein écran au défilement. */
export default function ClinicPreview() {
  return (
    <section id="la-clinique" className="relative mt-3 lg:mt-4">
      <div data-expand className="relative h-[78svh] overflow-hidden lg:h-[100svh]">
        <div data-parallax className="absolute inset-[-8%_0]">
          <Photo photo={photos.scanner} sizes="100vw" />
        </div>
      </div>

      <div className="container-page lg:pointer-events-none lg:absolute lg:inset-0">

        <div
          data-speed="1.15"
          className="pointer-events-auto relative mx-0 -mt-24 rounded-[20px] bg-white p-6 shadow-[var(--shadow-soft)] sm:mx-3 lg:absolute lg:bottom-[12%] lg:right-[calc(var(--gutter)+48px)] lg:mt-0 lg:max-w-[600px] lg:rounded-[28px] lg:p-10"
        >
          <h2 className="h2" data-split>
            Un établissement ancré à Cocody.
          </h2>
          <p className="mt-5 text-[17px] text-ink/85" data-reveal>
            Membre du {clinic.group}, la Polyclinique des II Plateaux accueille ses patients jour et nuit, boulevard Latrille.
          </p>
          <div className="mt-7" data-reveal>
            <Link href="/la-clinique" className="btn btn-secondary">
              Découvrir la clinique
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
