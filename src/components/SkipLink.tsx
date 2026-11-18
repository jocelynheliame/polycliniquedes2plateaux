/** Lien d'évitement clavier : visible au focus, mène au contenu principal (#contenu). */
export default function SkipLink() {
  return (
    <a
      href="#contenu"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-white focus:px-5 focus:py-3"
    >
      Aller au contenu
    </a>
  );
}
