import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import SkipLink from "@/components/SkipLink";
import { developer } from "@/content/site";

export const metadata: Metadata = {
  title: "Page non construite — Polyclinique des II Plateaux · Proposition non officielle",
};

/** Affichée pour toute adresse sans page (404) : le site est une démonstration de 3 pages. */
export default function NotFound() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="contenu" className="container-page flex min-h-[100svh] flex-col pb-24 pt-[128px] lg:pb-4 lg:pt-[136px]">
        <section className="on-dark flex flex-1 flex-col justify-center rounded-[24px] bg-brand-deep px-6 py-14 text-white lg:rounded-[36px] lg:px-20">
          <h1 className="h2 max-w-[18ch]">Cette page n’a pas été construite.</h1>
          <p className="mt-6 max-w-xl text-[18px] text-white/85">
            C’est un projet fictif réalisé par {developer.name}.
          </p>
          <p className="mt-9 font-bold">Envie d’en parler ? Contactez-moi :</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={developer.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              WhatsApp
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
            <a href={`mailto:${developer.email}`} className="btn btn-light-outline">
              E-mail
              <span className="sr-only"> à {developer.email}</span>
            </a>
            <a href={developer.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-light-outline">
              LinkedIn
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          </div>
          <Link href="/" className="mt-8 inline-flex min-h-11 items-center self-start text-[15px] text-white/85 underline underline-offset-4">
            Retour à l’accueil
          </Link>
        </section>
      </main>
    </>
  );
}
