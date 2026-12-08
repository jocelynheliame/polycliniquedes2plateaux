import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import SkipLink from "@/components/SkipLink";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import Photo from "@/components/Photo";
import PageHero from "@/components/PageHero";
import { ClinicMap } from "@/components/Location";
import ContactForm from "@/components/ContactForm";
import { clinic, developer, photos, tel } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact — Polyclinique des II Plateaux · Proposition non officielle",
  description: "Contacter Heliame Jocelyn au sujet de sa proposition de design non officielle pour la Polyclinique des II Plateaux.",
};

export default function ContactPage() {
  const lines = [
    { label: "Téléphone du créateur", value: developer.phone, href: tel(developer.phone) },
    { label: "WhatsApp du créateur", value: developer.phone, href: developer.whatsapp },
  ];
  return (
    <div className="inner-page contact-page">
      <SkipLink />
      <Header activeHref="/contact" />
      <main id="contenu">
        <PageHero
          photo={photos.accueil}
          title={["Contactez", "le créateur."]}
          lead="Une question sur cette démo ou un projet de site web ? Contactez Heliame Jocelyn. Cette page ne permet pas de joindre la clinique."
          position="object-[40%_center]"
        >
          <a data-magnetic href={developer.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Écrire au créateur sur WhatsApp</a>
          <a data-magnetic href="#acces" className="btn btn-light-outline">Voir l’itinéraire</a>
        </PageHero>

        {/* Le contenu glisse par-dessus la Hero épinglée */}
        <div className="sheet relative z-10 rounded-t-[28px] bg-page pt-3 lg:rounded-t-[44px] lg:pt-4">
          <section aria-labelledby="contact-emergency" className="container-page">
            <div data-rise className="flex flex-col gap-5 rounded-[24px] bg-emergency-soft px-5 py-7 text-emergency sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:rounded-full lg:px-12">
              <div>
                <h2 id="contact-emergency" className="text-[28px] font-medium leading-tight tracking-tight lg:text-[32px]">Urgences 24h/24</h2>
                <p className="mt-1 font-semibold">{clinic.hours}</p>
              </div>
              <p className="text-sm font-semibold">Ce site de démonstration ne prend aucun appel médical.</p>
            </div>
          </section>

          {/* Coordonnées : grands numéros, photo épinglée en parallaxe */}
          <section aria-labelledby="contact-details" className="container-page section-y">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div className="lg:sticky lg:top-36 lg:self-start">
                <h2 id="contact-details" className="h2" data-split>Les coordonnées<br />du créateur.</h2>
                <div data-reveal-img className="relative mt-8 hidden aspect-[4/5] max-w-[380px] overflow-hidden rounded-[24px] lg:block lg:rounded-[30px]">
                  <div data-parallax className="absolute inset-[-8%_0]">
                    <Photo photo={photos.sourire} sizes="380px" />
                  </div>
                </div>
              </div>
              <div>
                <ul className="divide-y divide-line border-y border-line" data-stagger>
                  {lines.map((line) => (
                    <li key={line.label} className="py-5 lg:py-6">
                      <p className="text-sm font-bold uppercase tracking-[0.14em] text-muted">{line.label}</p>
                      <a href={line.href} className="group mt-2 inline-flex items-center gap-4 text-[26px] font-medium leading-tight tracking-[-0.03em] text-brand-deep lg:text-[34px]">
                        <span className="link-underline">{line.value}</span>
                        <span aria-hidden className="arrow-btn hidden sm:grid">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <dl className="mt-2 divide-y divide-line" data-stagger>
                  <div className="contact-detail-row"><dt>E-mail</dt><dd><a href={`mailto:${developer.email}`} className="contact-text-link break-all">{developer.email}</a></dd></div>
                  <div className="contact-detail-row"><dt>Adresse de la clinique</dt><dd><address className="not-italic">{clinic.address.line1}<br />{clinic.address.line2}</address></dd></div>
                  <div className="contact-detail-row"><dt>Horaires</dt><dd><p>Ouverture : {clinic.hours}</p></dd></div>
                  <div className="contact-detail-row"><dt>Visites</dt><dd>{clinic.visitingHours}</dd></div>
                </dl>
              </div>
            </div>
          </section>

          {/* L'adresse glisse en grand, puis la carte s'ouvre jusqu'au plein écran */}
          <div aria-hidden className="overflow-hidden">
            <span data-drift="right" className="drift-line">{clinic.address.line2} · {clinic.address.line1.split(",")[0]} ·</span>
          </div>

          <section id="acces" aria-labelledby="contact-access" className="pt-10 lg:pt-14">
            <div className="container-page grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-14">
              <div>
                <h2 id="contact-access" className="h2" data-split>Où se situe<br />la clinique ?</h2>
                <p className="mt-5 text-muted" data-reveal>{clinic.address.line1}. {clinic.address.line2}.</p>
              </div>
              <a data-magnetic href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary self-start lg:self-end">Ouvrir l’itinéraire<span className="sr-only"> (nouvel onglet)</span><span aria-hidden="true">↗</span></a>
            </div>
            <div data-expand className="relative mt-10 h-[70svh] min-h-[420px] bg-mint lg:mt-14 lg:h-[88svh]">
              <ClinicMap />
            </div>
          </section>

          <section aria-labelledby="contact-appointment" className="container-page mt-3 lg:mt-4">
            <div data-rise className="flex flex-col gap-7 rounded-[24px] bg-mint p-6 py-9 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-14 lg:rounded-[36px] lg:p-12">
              <div><h2 id="contact-appointment" className="h3">Vous souhaitez prendre rendez-vous ?</h2><p className="mt-3 max-w-xl text-brand-deep">Le module de réservation n’est pas inclus dans cette démonstration.</p></div>
              <Link data-magnetic href={clinic.appointmentUrl} className="btn btn-dark shrink-0">Prendre rendez-vous</Link>
            </div>
          </section>

          <section id="formulaire" aria-labelledby="contact-form-title" className="container-page section-y">
            <div className="grid gap-9 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
              <div className="lg:sticky lg:top-36 lg:self-start">
                <h2 id="contact-form-title" className="h2" data-split>Un aperçu<br />du formulaire.</h2>
                <p className="mt-5 max-w-sm text-muted" data-reveal>Ce formulaire illustre la proposition de design de Heliame Jocelyn. Il ne permet pas de contacter la clinique.</p>
              </div>
              <div data-rise className="panel p-5 sm:p-8 lg:p-10"><ContactForm /></div>
            </div>
          </section>

          <Footer activeHref="/contact" />
        </div>
      </main>
      <Motion />
    </div>
  );
}
