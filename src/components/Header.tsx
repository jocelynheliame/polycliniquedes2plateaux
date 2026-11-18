"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { clinic, developer, nav, tel } from "@/content/site";
import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";

export default function Header({ activeHref }: { activeHref?: string }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-50">
      <p className="bg-brand-deep px-4 py-1.5 text-center text-[11px] font-semibold text-white/85 lg:text-[12px]">
        Proposition de design non officielle — ce n&apos;est pas le site de la clinique.{" "}
        <a href={developer.whatsapp} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap font-bold text-white underline underline-offset-2">
          Écrire au développeur
          <span className="sr-only"> sur WhatsApp (nouvel onglet)</span>
        </a>
      </p>
      <div data-intro-header className="px-[var(--gutter)] pt-2 lg:pt-3">
        <div className="mx-auto max-w-[1360px] rounded-[26px] bg-white shadow-[var(--shadow-soft)] lg:rounded-full">
          <div className="flex h-[62px] items-center justify-between gap-6 pl-4 pr-2.5 lg:h-[72px] lg:pl-7 lg:pr-3">
            <Link data-header-logo href="/" aria-label="Polyclinique des II Plateaux — accueil" className="shrink-0">
              <Logo priority className="w-[176px] lg:w-[172px] xl:w-[214px]" />
            </Link>

            <nav aria-label="Navigation principale" className="hidden lg:block">
              <ul className="flex items-center gap-6 whitespace-nowrap text-[15px] font-semibold xl:gap-8">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={item.href === activeHref ? "page" : undefined} className={`link-underline py-2 ${item.href === activeHref ? "underline underline-offset-8" : ""}`}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden items-center gap-2.5 whitespace-nowrap lg:flex">
              <a href={tel(clinic.phones.main)} className="btn btn-secondary !min-h-[48px]">
                Appeler
              </a>
              <a
                href={clinic.appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary !min-h-[48px]"
              >
                Rendez-vous
                <span className="sr-only"> (nouvel onglet)</span>
              </a>
            </div>

            <button
              ref={buttonRef}
              type="button"
              className="flex h-11 items-center gap-3 rounded-full bg-page px-4 text-[14px] font-bold lg:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Fermer" : "Menu"}
              <span aria-hidden className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 top-0 h-[2px] w-5 bg-ink transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : "translate-y-0"}`}
                />
                <span
                  className={`absolute left-0 top-0 h-[2px] w-5 bg-ink transition-transform duration-300 ${open ? "translate-y-[5px] -rotate-45" : "translate-y-[10px]"}`}
                />
              </span>
            </button>
          </div>

          <div id="menu-mobile" hidden={!open} className="lg:hidden">
            <nav aria-label="Navigation mobile" className="px-5 pb-6 pt-1">
              <ul className="flex flex-col">
                {nav.map((item) => (
                  <li key={item.href} className="border-t border-line">
                    <Link
                      href={item.href}
                     
                      aria-current={item.href === activeHref ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-[56px] items-center text-[24px] font-medium tracking-tight ${item.href === activeHref ? "underline underline-offset-8" : ""}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <a href={tel(clinic.phones.main)} className="btn btn-secondary">
                  Appeler
                </a>
                <a href={clinic.appointmentUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Rendez-vous
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              </div>
              <a
                href={tel(clinic.phones.emergency)}
                className="btn btn-emergency mt-3 w-full"
              >
                Urgences : {clinic.phones.emergency}
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
    <WhatsAppButton />
    </>
  );
}
