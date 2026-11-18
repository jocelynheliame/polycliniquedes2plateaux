import { keyFigures } from "@/content/site";

// Quatre blocs de largeurs et de tons différents (pas une grille de cartes identiques).
const blocks = [
  { tone: "bg-brand-deep text-white", value: "text-sage-btn", note: "text-white/70", speed: "1" },
  { tone: "bg-mint", value: "text-brand-deep", note: "text-ink/70", speed: "0.94" },
  { tone: "bg-peach", value: "text-brand-deep", note: "text-ink/70", speed: "1.06" },
  { tone: "bg-sky", value: "text-brand-deep", note: "text-ink/70", speed: "0.97" },
] as const;

/**
 * Chiffres clés en quatre blocs : chaque bloc s'ouvre par un volet, le chiffre monte
 * et compte jusqu'à sa valeur (data-count, chiffres seuls), puis le libellé arrive.
 * Valeur exacte lue par les lecteurs d'écran (sr-only) et affichée sans JavaScript.
 */
export default function KeyFigures() {
  return (
    <section aria-labelledby="chiffres-titre" className="container-page mt-16 lg:mt-24">
      <h2 id="chiffres-titre" className="h2 max-w-xl" data-split>
        La clinique en quatre repères.
      </h2>
      <ul data-figures className="mt-8 grid grid-cols-2 gap-3 lg:mt-12 lg:grid-cols-[1.35fr_1fr_1fr_1.15fr] lg:gap-4">
        {keyFigures.map((f, i) => {
          const b = blocks[i];
          return (
            <li
              key={f.label}
              data-speed={b.speed}
              className={i === 0 || i === 3 ? "col-span-2 lg:col-span-1" : ""}
            >
              <div
                data-figure
                className={`flex h-full min-h-[200px] flex-col justify-between gap-8 rounded-[22px] p-6 lg:min-h-[300px] lg:rounded-[28px] lg:p-8 ${b.tone}`}
              >
                <p className={`overflow-hidden pb-1 text-[56px] font-light leading-none tracking-[-0.05em] lg:text-[clamp(3.5rem,5vw,5.25rem)] ${b.value}`}>
                  <span className="sr-only">{f.value}</span>
                  <span aria-hidden data-figure-value data-count={/^\d+$/.test(f.value) ? f.value : undefined} className="block">
                    {f.value}
                  </span>
                </p>
                <div data-figure-text>
                  <p className="text-[16px] font-semibold leading-snug lg:text-[18px]">{f.label}</p>
                  {f.note && <p className={`mt-1 text-[13px] ${b.note}`}>{f.note}</p>}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
