import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import SkipLink from "@/components/SkipLink";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import Photo from "@/components/Photo";
import PageHero from "@/components/PageHero";
import { clinic, clinicProfile as profile, photos } from "@/content/site";

export const metadata: Metadata = {
  title: "La clinique — Polyclinique des II Plateaux · Proposition non officielle",
  description: `Présentation, direction et engagements de ${clinic.name}. Proposition de design non officielle par Heliame Jocelyn, à partir des informations du site officiel.`,
};

// Panneaux du parcours des valeurs : couleurs et largeurs variées (pas de grille identique).
const valueTones = [
  { className: "bg-mint", width: "34vw" },
  { className: "bg-peach", width: "40vw" },
  { className: "bg-sky", width: "32vw" },
  { className: "on-dark bg-brand-deep text-white", width: "38vw" },
];
const axisTones = ["bg-mint", "bg-peach", "bg-sky", "on-dark bg-brand-deep text-white"];

export default function ClinicPage() {
  const [firstValues, lastValues] = [profile.values.slice(0, 2), profile.values.slice(2)];
  return (
    <div className="inner-page clinic-page">
      <SkipLink />
      <Header activeHref="/la-clinique" />
      <main id="contenu">
        <PageHero
          photo={photos.scanner}
          title={["La Polyclinique", "des II Plateaux."]}
          lead={profile.presentation}
        >
          <a data-magnetic href="#gerant" className="btn btn-primary">Découvrir la clinique</a>
          <Link data-magnetic href="/contact" className="btn btn-light-outline">Nous contacter</Link>
        </PageHero>

        {/* Le contenu glisse par-dessus la Hero épinglée */}
        <div className="sheet relative z-10 rounded-t-[28px] bg-page lg:rounded-t-[44px]">
          {/* Manifeste : la mission se lit mot à mot au défilement */}
          <section aria-labelledby="mission-title" className="container-page section-y">
            <h2 id="mission-title" className="h2 max-w-2xl" data-split>Une mission.<br />Un cap commun.</h2>
            <p data-words className="mt-10 max-w-[22ch] text-[clamp(2rem,4.6vw+0.4rem,4.6rem)] font-medium leading-[1.04] tracking-[-0.04em] text-brand-deep lg:mt-14">
              {profile.mission}
            </p>
            <div className="mt-12 grid gap-6 border-t border-line pt-8 lg:mt-16 lg:grid-cols-[0.4fr_1fr] lg:gap-16" data-reveal>
              <h3 className="h3">Vision</h3>
              <div>
                <p className="max-w-2xl text-[18px] text-ink lg:text-[20px]">{profile.vision}</p>
              </div>
            </div>
          </section>

          {/* Le mot du gérant : portrait épinglé pendant la lecture */}
          <section id="gerant" aria-labelledby="manager-title" className="container-page">
            <div data-rise className="panel grid gap-10 p-5 py-10 sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:p-12">
              <div className="lg:sticky lg:top-36 lg:self-start">
                {/* Cadre 4:3 sans débord de parallaxe : visage et buste entiers. */}
                <div data-reveal-img className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-peach lg:rounded-[30px]">
                  <div className="absolute inset-0">
                    <Photo photo={profile.manager.photo} sizes="(min-width: 1024px) 44vw, 92vw" />
                  </div>
                </div>
              </div>
              <div className="lg:py-6">
                <h2 id="manager-title" className="h2" data-split>Le mot<br />du gérant.</h2>
                <div className="mt-8 space-y-6 text-[18px] leading-relaxed text-ink lg:text-[20px]" data-stagger>
                  {profile.manager.message.map((p) => <p key={p}>{p}</p>)}
                </div>
                <a href={profile.manager.source} target="_blank" rel="noopener noreferrer" className="contact-text-link mt-3 inline-flex min-h-11 items-center">Lire le message original<span className="sr-only"> (nouvel onglet)</span></a>
              </div>
            </div>
          </section>

          {/* Transition : les valeurs défilent en grand */}
          <div aria-hidden className="overflow-hidden pt-[var(--section-y)]">
            <span data-drift className="drift-line">{profile.values.map((v) => v.name).join(" · ")} ·</span>
          </div>

          {/* Les valeurs : parcours horizontal épinglé sur desktop */}
          <section data-hscroll aria-labelledby="values-title" className="pb-[var(--section-y)] pt-10 lg:pt-0">
            <ul data-hscroll-track className="container-page grid gap-3 md:grid-cols-2">
              <li data-hscroll-panel style={{ "--panel-w": "30vw" } as CSSProperties} className="flex flex-col justify-between gap-8 py-6 md:col-span-2 lg:pr-10">
                <h2 id="values-title" className="h2">Les valeurs<br />qui nous réunissent.</h2>
                <div>
                  <a href={profile.valuesSource} target="_blank" rel="noopener noreferrer" className="contact-text-link mt-3 inline-flex min-h-11 items-center">Mission, vision et valeurs<span className="sr-only"> (nouvel onglet)</span></a>
                </div>
              </li>
              {firstValues.map((value, i) => (
                <ValuePanel key={value.name} value={value} tone={valueTones[i]} />
              ))}
              <li data-hscroll-panel style={{ "--panel-w": "44vw" } as CSSProperties} className="relative min-h-[300px] overflow-hidden rounded-[24px] md:col-span-2 lg:rounded-[36px]">
                <div data-hscroll-parallax className="absolute inset-y-0 -inset-x-[12%]">
                  <Photo photo={photos.accueil} sizes="(min-width: 1024px) 52vw, 92vw" />
                </div>
              </li>
              {lastValues.map((value, i) => (
                <ValuePanel key={value.name} value={value} tone={valueTones[i + 2]} />
              ))}
            </ul>
          </section>

          {/* Équipe dirigeante */}
          <section aria-labelledby="team-title" className="container-page">
            <div data-rise className="panel p-5 py-10 sm:p-8 lg:p-12">
              <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-14">
                <h2 id="team-title" className="h2" data-split>L’équipe<br />dirigeante.</h2>
              </div>
              <dl className="mt-10 divide-y divide-line border-y border-line" data-stagger>
                {profile.leadership.map((person) => (
                  <div key={person.name} className="grid gap-1 py-5 transition-colors duration-300 hover:bg-mint/50 md:grid-cols-2 md:gap-8 md:px-4">
                    <dt className="text-[19px] font-semibold tracking-[-0.01em] lg:text-[22px]">{person.name}</dt>
                    <dd className="text-muted md:self-center">{person.role}</dd>
                  </div>
                ))}
              </dl>
              <a href={profile.leadershipSource} target="_blank" rel="noopener noreferrer" className="contact-text-link mt-6 inline-flex min-h-11 items-center">Voir toute l’équipe<span className="sr-only"> (nouvel onglet)</span></a>
            </div>
          </section>

          {/* Qualité : titre épinglé, axes en cartes empilées, objectifs le long d'un trait */}
          <section aria-labelledby="quality-title" className="container-page section-y">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <div className="lg:sticky lg:top-36 lg:self-start">
                <h2 id="quality-title" className="h2" data-split>La qualité,<br />une démarche collective.</h2>
                <p className="mt-5 max-w-md text-muted" data-reveal>Les axes et objectifs ci-dessous expriment une politique, sans constituer une certification.</p>
                <a href={profile.quality.source} target="_blank" rel="noopener noreferrer" className="contact-text-link mt-4 inline-flex min-h-11 items-center">Consulter la politique qualité<span className="sr-only"> (nouvel onglet)</span></a>
              </div>
              <div>
                <h3 className="sr-only">Les axes annoncés</h3>
                <ul data-stack className="space-y-4">
                  {profile.quality.axes.map((axis, i) => (
                    <li key={axis.name} className={`sticky top-36 flex min-h-[240px] flex-col justify-between gap-10 rounded-[24px] p-7 shadow-[var(--shadow-soft)] lg:top-40 lg:min-h-[300px] lg:rounded-[36px] lg:p-10 ${axisTones[i % axisTones.length]}`}>
                      <p className="text-[clamp(2rem,3.4vw+0.6rem,3.6rem)] font-medium leading-none tracking-[-0.04em]">{axis.name}</p>
                      <p className="max-w-md text-[17px] lg:text-[19px]">{axis.description}</p>
                    </li>
                  ))}
                </ul>

                <h3 className="h3 mt-14">Les objectifs associés</h3>
                <div className="relative mt-6 pl-7">
                  <span aria-hidden className="absolute left-0 top-0 h-full w-[2px] rounded-full bg-line" />
                  <span aria-hidden data-progress className="absolute left-0 top-0 h-full w-[2px] rounded-full bg-brand-action" />
                  <ul className="space-y-5 text-[17px] text-ink" data-stagger>
                    {profile.quality.objectives.map((objective) => <li key={objective}>{objective}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <Footer activeHref="/la-clinique" />
        </div>
      </main>
      <Motion />
    </div>
  );
}

function ValuePanel({
  value,
  tone,
}: {
  value: { name: string; description: string };
  tone: { className: string; width: string };
}) {
  return (
    <li
      data-hscroll-panel
      style={{ "--panel-w": tone.width } as CSSProperties}
      className={`flex min-h-[260px] flex-col justify-between gap-10 rounded-[24px] p-7 lg:rounded-[36px] lg:p-10 ${tone.className}`}
    >
      <h3 className="text-[clamp(2.2rem,3.6vw+0.6rem,4rem)] font-medium leading-[0.98] tracking-[-0.04em]">{value.name}</h3>
      <p className="max-w-sm text-[17px] lg:text-[19px]">{value.description}</p>
    </li>
  );
}
