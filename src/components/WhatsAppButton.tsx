import { developer } from "@/content/site";

/**
 * Bouton flottant vers le développeur de cette proposition (pas vers la clinique).
 * Vert WhatsApp volontairement distinct des boutons de la clinique.
 * Mobile : pastille ronde ; desktop : pastille avec texte. Toujours en bas à droite.
 */
export default function WhatsAppButton() {
  return (
    <a
      href={developer.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-40 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] text-[14px] font-bold text-[#052e2b] shadow-[0_10px_30px_rgb(4_40_42/0.3)] transition-transform duration-200 hover:-translate-y-0.5 lg:bottom-6 lg:right-6 lg:h-auto lg:min-h-[48px] lg:w-auto lg:gap-2.5 lg:py-2 lg:pl-3.5 lg:pr-5"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" />
        <path fill="currentColor" stroke="none" d="M9 7.8c-.4 1.9 1.6 5.2 4.6 6.6 1.1.5 2.1.3 2.6-.7l.1-.5-1.9-.9-.8.8c-.9-.4-2-1.4-2.4-2.4l.8-.7-.8-1.9-.5-.1c-.5.1-1.4.9-1.7 1.8z" />
      </svg>
      <span className="sr-only lg:not-sr-only">Écrire au développeur</span>
      <span className="sr-only"> sur WhatsApp (nouvel onglet)</span>
    </a>
  );
}
