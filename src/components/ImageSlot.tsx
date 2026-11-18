/**
 * Emplacement d'une photographie authentique de la clinique.
 * Tant que la photo n'est pas fournie (et les autorisations obtenues),
 * l'emplacement est signalé comme tel. Aucune image de banque d'images
 * n'est présentée comme étant la clinique.
 * Remplacer par <Image> de next/image quand la photo est disponible.
 */
export default function ImageSlot({
  label,
  className = "",
  labelAt = "bottom",
  ...rest
}: {
  label: string;
  className?: string;
  labelAt?: "top" | "bottom";
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="img"
      aria-label={`Emplacement photo : ${label}`}
      className={`image-slot ${className}`}
      {...rest}
    >
      <span
        className={`absolute left-4 right-4 flex items-end justify-between gap-4 text-white/85 ${labelAt === "top" ? "top-4 items-start" : "bottom-4"}`}
      >
        <span className="max-w-[16rem] text-[13px] leading-snug">{label}</span>
        <span className="shrink-0 rounded-full border border-white/40 px-3 py-1 text-[11px] font-bold">
          Photo à fournir
        </span>
      </span>
    </div>
  );
}
