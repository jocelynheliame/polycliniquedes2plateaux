import Link from "next/link";
import { clinic, developer, nav, photos, tel } from "@/content/site";
import Logo from "./Logo";
import Photo from "./Photo";

export default function Footer({ activeHref }: { activeHref?: string }) {
  return (
    <footer className="container-page pb-3 lg:pb-4">
      <div data-zoom-in className="on-dark overflow-hidden rounded-[24px] bg-brand-deep text-white lg:rounded-[36px]">
        <div className="grid gap-10 border-b border-white/15 p-6 py-14 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-14 lg:py-20">
          <div className="lg:col-span-7">
            <p className="h2" data-split>
              Une question, un rendez-vous&nbsp;? <span className="text-sage-btn">Nous sommes là, jour et nuit.</span>
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row" data-reveal>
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
              <a data-magnetic href={tel(clinic.phones.main)} className="btn btn-light-outline">
                Appeler le {clinic.phones.main}
              </a>
            </div>
          </div>
          {/* Cadre carré : toute la hauteur de la photo reste visible (tête non coupée). */}
          <div data-reveal-img className="relative aspect-square overflow-hidden rounded-[22px] lg:col-span-5 lg:rounded-[28px]">
            <div className="absolute inset-0">
              <Photo photo={photos.medecinDehors} sizes="(min-width: 1024px) 38vw, 92vw" className="object-[38%_center]" />
            </div>
          </div>
        </div>

        <div className="grid gap-12 p-6 py-12 lg:grid-cols-12 lg:p-14">
          <div className="lg:col-span-4">
            <div className="inline-block rounded-[18px] bg-white px-4 py-3">
              <Logo className="w-[190px]" />
            </div>
            <p className="mt-6 max-w-xs text-[15px] text-white/75">
              {clinic.group}. Cocody, Deux-Plateaux. Ouverte {clinic.hours}.
            </p>
          </div>

          <nav aria-label="Pied de page" className="lg:col-span-2">
            <p className="mb-3 text-[13px] font-bold text-white/60">Navigation</p>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={item.href === activeHref ? "page" : undefined} className={`inline-flex min-h-[44px] items-center hover:underline ${item.href === activeHref ? "underline underline-offset-4" : ""}`}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="mb-3 text-[13px] font-bold text-white/60">Coordonnées</p>
            <address className="space-y-1 not-italic text-white/90">
              <p>{clinic.address.line1}</p>
              <p>{clinic.address.line2}</p>
              <p className="pt-3">
                Urgences :{" "}
                <a href={tel(clinic.phones.emergency)} className="font-bold underline-offset-4 hover:underline">
                  {clinic.phones.emergency}
                </a>
              </p>
              <p>
                Standard :{" "}
                <a href={tel(clinic.phones.main)} className="underline-offset-4 hover:underline">
                  {clinic.phones.main}
                </a>
              </p>
            </address>
          </div>

          <div className="lg:col-span-3">
            <p className="mb-3 text-[13px] font-bold text-white/60">Suivre la clinique</p>
            <ul>
              {clinic.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center hover:underline"
                  >
                    {s.label}
                    <span className="sr-only"> (nouvel onglet)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15">
          <p className="p-6 text-[12px] leading-relaxed text-white/70 lg:px-14">
            Proposition de design non officielle, réalisée par Heliame Jocelyn. Ce site n&apos;est pas le site de la {clinic.name}.{" "}
            <a href={developer.whatsapp} className="font-bold text-white underline underline-offset-2" target="_blank" rel="noopener noreferrer">
              Écrire au développeur sur WhatsApp
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
