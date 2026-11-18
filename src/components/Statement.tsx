import Image from "next/image";
import { clinic, photos } from "@/content/site";

/**
 * Accroche géante épinglée : les lettres s'allument au défilement, puis la pastille
 * (vraie photo de l'accueil) s'ouvre jusqu'au plein écran (calque data-statement-fill).
 * Sans JavaScript ou en mouvement réduit : le texte et la pastille seuls.
 */
export default function Statement() {
  const [before, after] = clinic.statement;
  return (
    <section data-statement className="relative overflow-hidden">
      <div className="container-page flex min-h-[100svh] items-center py-16 lg:py-28">
        <p className="statement-text">
          <span data-statement-words>{before}</span>{" "}
          <span
            data-statement-pill
            aria-hidden
            className="relative inline-block h-[0.74em] w-[1.9em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline"
          >
            <Image src={photos.accueil.src} alt="" fill sizes="(min-width: 1024px) 240px, 140px" className="object-cover object-[40%_center]" />
          </span>{" "}
          <span data-statement-words>{after}</span>
        </p>
      </div>

      <div data-statement-fill aria-hidden className="pointer-events-none invisible absolute inset-0">
        <div data-statement-fill-img className="absolute inset-0">
          <Image src={photos.accueil.src} alt="" fill sizes="100vw" className="object-cover object-[40%_center]" />
        </div>
      </div>
    </section>
  );
}
