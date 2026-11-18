import Image from "next/image";
import type { Photo as PhotoType } from "@/content/site";

/**
 * Photo optimisée (next/image). Aucune étiquette ni mention d'origine sur le site (demande d'Heliame).
 * Le parent doit être positionné (relative/absolute) et dimensionné.
 */
export default function Photo({
  photo,
  sizes,
  priority = false,
  className = "",
}: {
  photo: PhotoType;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
