import Image from "next/image";
import { insurers } from "@/content/site";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center ${hidden ? "marquee-dup" : ""}`}
    >
      {insurers.map((it) => (
        <li
          key={it.name}
          className="mx-1.5 flex h-[76px] w-[176px] items-center justify-center rounded-full bg-white px-8 lg:mx-2 lg:h-[96px] lg:w-[230px]"
        >
          <Image
            src={it.logo}
            alt={hidden ? "" : it.name}
            width={it.w}
            height={it.h}
            className="h-auto max-h-[44px] w-auto max-w-full object-contain lg:max-h-[56px]"
          />
        </li>
      ))}
    </ul>
  );
}

export default function InsuranceMarquee() {
  return (
    <section id="assurances" aria-labelledby="assurances-titre" className="pb-4 pt-10 lg:pt-16">
      <div className="container-page mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <h2 id="assurances-titre" data-reveal className="text-[20px] font-semibold tracking-tight lg:text-[24px]">
          Assurances et mutuelles partenaires
        </h2>
        <p data-reveal className="text-[13px] text-muted">
          Vérifiez votre couverture à l&apos;accueil
        </p>
      </div>
      <div className="marquee overflow-hidden" tabIndex={0} aria-label="Assureurs partenaires, défilement">
        <div className="marquee-track">
          <Row />
          <Row hidden />
          <Row hidden />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
