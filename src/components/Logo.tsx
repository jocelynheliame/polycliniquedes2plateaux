import Image from "next/image";

/**
 * Logo officiel repris tel quel du site de la clinique (pas de version HD fournie).
 * Ne jamais le redessiner, le recolorer, lui ajouter une ombre ni l'animer.
 * Fond blanc obligatoire (le fichier n'a pas de transparence).
 */
export default function Logo({ className = "w-[176px] lg:w-[214px]", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/logo.webp"
      alt="Polyclinique des II Plateaux"
      width={640}
      height={163}
      priority={priority}
      className={`h-auto ${className}`}
    />
  );
}
