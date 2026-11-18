import Logo from "./Logo";

/**
 * Rideau d'ouverture : le logo se dévoile sur fond blanc, le filet se trace,
 * puis le rideau remonte comme un volet (piloté par Motion.tsx).
 * Sans JavaScript ou en mouvement réduit, une règle CSS le masque (globals.css).
 */
export default function IntroCurtain() {
  return (
    <div data-intro-curtain aria-hidden className="intro-curtain pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-white">
      <div className="flex flex-col items-center">
        <div data-intro-logo>
          <Logo className="w-[220px] lg:w-[300px]" priority />
        </div>
        <span className="mt-8 block h-[2px] w-[180px] overflow-hidden rounded-full bg-line lg:w-[240px]">
          <span data-intro-line className="block h-full w-full origin-left scale-x-0 bg-brand-logo" />
        </span>
      </div>
    </div>
  );
}
