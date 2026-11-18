"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { gsap } from "gsap";
import { clinic, services, tel } from "@/content/site";
import ImageSlot from "./ImageSlot";
import Photo from "./Photo";

const emergency = services.find((s) => s.name === "Urgences")!;
const list = services.filter((s) => s.name !== "Urgences");

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Visual({ index }: { index: number }) {
  const s = list[index];
  return s.photo ? (
    <Photo photo={s.photo} sizes="(min-width: 1024px) 45vw, 92vw" />
  ) : (
    <ImageSlot label={`Service ${s.name} de la clinique`} className="absolute inset-0 h-full w-full" />
  );
}

export default function Specialties() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const layer = useRef<HTMLDivElement>(null);
  const base = useId();
  const count = list.length;
  const current = list[active];

  const select = (i: number) => {
    if (i === active) return;
    setPrev(active);
    setActive(i);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    tabs.current[i]?.scrollIntoView({ block: "nearest", inline: "center", behavior: reduce ? "auto" : "smooth" });
  };

  // Transition d'image : la nouvelle photo s'ouvre par un volet, l'ancienne reste dessous.
  useEffect(() => {
    if (prev === null || !layer.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const t = setTimeout(() => setPrev(null), 0);
      return () => clearTimeout(t);
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        layer.current,
        { clipPath: "inset(0% 0% 0% 100%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut", onComplete: () => setPrev(null) },
      );
      gsap.fromTo(layer.current!.firstElementChild, { scale: 1.22 }, { scale: 1, duration: 1.4, ease: "expo.out" });
    });
    return () => ctx.revert();
  }, [active, prev]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next: Record<string, number> = {
      ArrowRight: (i + 1) % count,
      ArrowLeft: (i - 1 + count) % count,
      Home: 0,
      End: count - 1,
    };
    if (!(e.key in next)) return;
    e.preventDefault();
    select(next[e.key]);
    tabs.current[next[e.key]]?.focus();
  };

  return (
    <section id="specialites" className="container-page">
      <div data-rise className="panel px-5 py-12 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="h2" data-split>
            Chaque besoin de santé a sa porte d&apos;entrée.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-muted" data-reveal>
            13 services coordonnés, chacun sous la responsabilité d&apos;un chef de service. Nos médecins consultent dans 28 spécialités.
          </p>
        </div>

        {/* Urgences : toujours en tête */}
        <div
          data-reveal
          className="mt-10 grid gap-5 rounded-[22px] bg-emergency-soft p-6 text-emergency lg:mt-14 lg:grid-cols-[1fr_auto] lg:items-center lg:rounded-full lg:py-6 lg:pl-10 lg:pr-4"
        >
          <div className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:gap-6">
            <span className="text-[32px] font-medium leading-none tracking-tight lg:text-[44px]">Urgences</span>
            <span className="text-[14px] font-bold">
              Ouvert {clinic.hours} · Chef de service : {emergency.head}
            </span>
          </div>
          <a href={tel(clinic.phones.emergency)} className="btn btn-emergency group">
            Appeler le {clinic.phones.emergency}
            <Arrow />
          </a>
        </div>

        {/* Mobile : le détail du service en haut, les onglets dessous (on change de service sans remonter). */}
        <div className="flex flex-col">
        <div
          role="tablist"
          aria-label="Services"
          className="no-scrollbar order-2 -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 lg:order-1 lg:mx-0 lg:mt-10 lg:flex-wrap lg:justify-center lg:overflow-visible lg:px-0"
          data-stagger
        >
          {list.map((s, i) => {
            const selected = i === active;
            return (
              <button
                key={s.name}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${base}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${base}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`min-h-[44px] shrink-0 rounded-full border-[1.5px] px-5 text-[14px] font-semibold transition-colors duration-200 ${
                  selected
                    ? "border-brand-deep bg-brand-deep text-white"
                    : "border-line bg-white text-ink hover:border-brand-deep"
                }`}
              >
                {s.name}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`${base}-panel`}
          aria-labelledby={`${base}-tab-${active}`}
          tabIndex={0}
          className="order-1 mt-8 grid gap-3 rounded-[24px] bg-mint p-3 lg:order-2 lg:mt-5 lg:grid-cols-[1fr_1.1fr] lg:rounded-[32px] lg:p-4"
        >
          <div key={current.name} className="panel-in flex flex-col justify-between gap-10 p-3 pb-4 lg:p-8">
            <div>
              <p className="text-[13px] font-bold text-brand-deep">
                Service {String(active + 1).padStart(2, "0")} sur {count}
              </p>
              <h3 className="mt-3 text-[32px] font-medium leading-[1.05] tracking-[-0.035em] lg:text-[52px]">
                {current.name}
              </h3>
              <p className="mt-4 max-w-md text-[17px] text-ink/85">{current.summary}</p>
              <p className="mt-5 inline-flex rounded-full bg-white/70 px-4 py-2 text-[14px] font-semibold">
                Chef de service : {current.head}
              </p>
            </div>
            <div>
              <a
                data-magnetic
                href={clinic.appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark w-full sm:w-auto"
              >
                Prendre rendez-vous
                <span className="sr-only"> (nouvel onglet)</span>
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] lg:aspect-auto lg:min-h-[480px] lg:rounded-[24px]">
            {prev !== null && (
              <div className="absolute inset-0">
                <Visual index={prev} />
              </div>
            )}
            <div ref={layer} key={active} className="absolute inset-0">
              <div className="absolute inset-0">
                <Visual index={active} />
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
