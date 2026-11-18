import Link from "next/link";
import { clinic, tel } from "@/content/site";

export function ClinicMap() {
  return (
    <iframe
      title="Carte : Polyclinique des II Plateaux, boulevard Latrille, Cocody"
      src={clinic.mapsEmbed}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="map-frame absolute inset-0 h-full w-full border-0"
    />
  );
}

export default function Location() {
  const rows = [
    { label: "Urgences 24h/24", value: clinic.phones.emergency, href: tel(clinic.phones.emergency), urgent: true },
    { label: "Standard", value: clinic.phones.main, href: tel(clinic.phones.main) },
    { label: "Mobile", value: clinic.phones.mobile, href: tel(clinic.phones.mobile) },
    { label: "E-mail", value: clinic.email, href: `mailto:${clinic.email}` },
    { label: "Horaires", value: clinic.hours },
    { label: "Visites", value: clinic.visitingHours },
  ];
  return (
    <section id="localisation" className="container-page mt-3 lg:mt-4">
      <div data-rise className="panel grid gap-10 p-5 py-10 lg:grid-cols-12 lg:gap-14 lg:p-12">
        <div className="lg:col-span-5">
          <h2 className="h2" data-split>
            Nous trouver, de jour comme de nuit.
          </h2>
          <address className="mt-7 not-italic" data-reveal>
            <p className="text-[22px] font-medium leading-snug tracking-tight">{clinic.address.line1}</p>
            <p className="mt-1 text-muted">{clinic.address.line2}</p>
          </address>

          <dl className="mt-7 divide-y divide-line border-y border-line text-[15px]" data-stagger>
            {rows.map((r) => (
              <div key={r.label} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3.5">
                <dt className={`font-semibold ${r.urgent ? "text-emergency" : ""}`}>{r.label}</dt>
                <dd className="text-right">
                  {r.href ? (
                    <a
                      href={r.href}
                      className={`break-all underline-offset-4 hover:underline ${r.urgent ? "font-bold text-emergency" : ""}`}
                    >
                      {r.value}
                    </a>
                  ) : (
                    r.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row" data-reveal>
            <a data-magnetic href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Itinéraire
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
            <Link href="/contact" className="btn btn-secondary">
              Nous contacter
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div
            data-reveal-img
            className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-mint lg:aspect-auto lg:h-full lg:min-h-[520px] lg:rounded-[28px]"
          >
            <ClinicMap />
          </div>
        </div>
      </div>
    </section>
  );
}
