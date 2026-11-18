"use client";

import { useEffect, useState } from "react";
import { clinic } from "@/content/site";

/**
 * Pastille « ouvert » du hero. Rend le fait (24h/24, 7j/7) concret en
 * affichant l'heure qu'il est à Abidjan. Sans JavaScript, on garde la
 * mention statique.
 */
export default function OpenNow() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("fr-FR", {
      timeZone: clinic.timeZone,
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setTime(fmt.format(new Date()));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return (
    <p className="inline-flex items-center gap-2.5 rounded-full bg-white py-2 pl-3 pr-4 text-[13px] font-bold text-brand-deep">
      <span aria-hidden className="relative grid h-3 w-3 place-items-center">
        <span className="absolute h-3 w-3 rounded-full bg-[#2f9e6a]/25" />
        <span className="h-2 w-2 rounded-full bg-[#2f9e6a]" />
      </span>
      {time ? (
        <span>
          Ouvert maintenant <span className="font-semibold text-muted">· {time} à Abidjan</span>
        </span>
      ) : (
        <span>Ouvert {clinic.hours}</span>
      )}
    </p>
  );
}
