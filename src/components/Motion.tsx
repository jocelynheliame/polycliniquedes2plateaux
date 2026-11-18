"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const INTRO_KEY = "p2p-intro-vue";

// Décidé une seule fois par chargement de page (l'effet peut être rejoué en développement).
let playCurtain: boolean | undefined;
function shouldPlayCurtain() {
  if (playCurtain === undefined) {
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "1";
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* stockage indisponible : on joue l'intro */
    }
    playCurtain = !seen;
  }
  return playCurtain;
}

/**
 * Chef d'orchestre des animations de la page (GSAP + ScrollTrigger + SplitText).
 *
 * Attributs pilotés :
 *  - Intro : data-intro-curtain / -logo / -line / -header, data-hero-media, data-hero-img,
 *    data-hero-title, data-hero-fade
 *  - Hero au défilement : data-hero (épinglée, le contenu suivant la recouvre),
 *    data-hero-content, data-hero-scroll, data-hero-dim
 *  - Sections : data-split (titres ligne à ligne), data-reveal, data-stagger,
 *    data-reveal-img (volet + zoom), data-parallax, data-speed (profondeur, desktop),
 *    data-rise (panneau qui monte), data-figure, data-statement, data-zoom-in, data-magnetic
 *
 * Mouvement réduit : rien ne bouge, le rideau est retiré, le contenu reste lisible.
 * Sans JavaScript : tout est visible (les états initiaux sont posés ici).
 */
// Sélecteurs absents d'une page (ex. photo flottante hors accueil) : on les ignore sans avertissement GSAP.
const has = (selector: string) => !!document.querySelector(selector);

export default function Motion() {
  useEffect(() => {
    const curtain = document.querySelector<HTMLElement>("[data-intro-curtain]");
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 1024px)",
        fine: "(pointer: fine)",
      },
      (context) => {
        const { motion, desktop, fine } = context.conditions as Record<string, boolean>;
        if (!motion) {
          if (curtain) curtain.style.display = "none";
          return;
        }

        /* ------------------------------------------------------------ Intro */
        const curtainOn =
          !!curtain && shouldPlayCurtain() && getComputedStyle(curtain).visibility !== "hidden";
        if (curtain) curtain.style.animation = "none";

        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        // Rideau (une fois par session) : le logo se dévoile de gauche à droite en montant,
        // le filet se trace, puis le rideau remonte comme un volet et découvre la Hero.
        // (Animation du logo autorisée par Heliame le 18/11/2026.)
        if (curtainOn && curtain) {
          gsap.set(curtain, { autoAlpha: 1 });
          intro
            .fromTo(
              "[data-intro-logo]",
              { clipPath: "inset(0% 100% 0% 0%)", y: 24, scale: 0.94 },
              { clipPath: "inset(0% 0% 0% 0%)", y: 0, scale: 1, duration: 1, ease: "expo.out" },
              0,
            )
            .to("[data-intro-line]", { scaleX: 1, duration: 0.8, ease: "power2.inOut" }, 0.35)
            .to("[data-intro-logo]", { y: -16, autoAlpha: 0, duration: 0.5, ease: "power2.in" }, "+=0.1")
            .to(curtain, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "+=0.05")
            .set(curtain, { display: "none" });
        } else if (curtain) {
          curtain.style.display = "none";
        }

        // Accueil desktop : l'image de la Hero est une carte à droite (clip-path) qui
        // s'ouvre jusqu'au plein écran au défilement. Valeurs en px pour que GSAP interpole.
        const framed = desktop && has(".hero-frame");
        const frame = (top?: number) => {
          if (!framed) return `inset(${top ?? 0}px 0px 0px 0px round 0px)`;
          const g = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--gutter")) || 32;
          return `inset(${top ?? 144}px ${g}px ${g}px ${Math.round(window.innerWidth * 0.59)}px round 32px)`;
        };

        // Ouverture de la Hero : l'image se découvre de bas en haut et dézoome,
        // les mots du titre montent, l'en-tête descend.
        const at = curtainOn ? "-=0.55" : 0;
        if (has("[data-hero-media]")) {
          intro
            .fromTo(
              "[data-hero-media]",
              { clipPath: frame(window.innerHeight) },
              { clipPath: frame(), duration: 1.3, ease: "expo.inOut", ...(framed ? {} : { clearProps: "clipPath" }) },
              at,
            )
            .from("[data-hero-img]", { scale: 1.3, duration: 2 }, "<0.15");
        }

        const title = document.querySelector("[data-hero-title]");
        if (title) {
          const split = SplitText.create(title, { type: "words", mask: "words" });
          intro.from(split.words, { yPercent: 115, duration: 1.1, stagger: 0.06 }, at === 0 ? 0.35 : "<0.35");
        }
        if (has("[data-hero-fade]"))
          intro.from("[data-hero-fade]", { y: 30, autoAlpha: 0, duration: 1, stagger: 0.08 }, "<0.45");
        if (has("[data-intro-header]"))
          intro.from("[data-intro-header]", { yPercent: -150, duration: 1.1 }, "<");
        // Logo de l'en-tête : se dévoile de gauche à droite à chaque chargement.
        if (has("[data-header-logo]"))
          intro.fromTo(
            "[data-header-logo]",
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut", clearProps: "clipPath" },
            "<0.3",
          );

        /* ------------------------------------------- Hero au défilement */
        const hero = document.querySelector("[data-hero]");
        if (hero && framed) {
          // La feuille de contenu arrive 60 % d'écran plus tard : le temps que l'image s'ouvre.
          const hold = 0.6;
          const sheet = document.querySelector(".sheet");
          if (sheet) gsap.set(sheet, { marginTop: `${hold * 100}vh` });
          gsap
            .timeline({
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: () => `+=${window.innerHeight * (1 + hold)}`,
                scrub: true,
                pin: true,
                pinSpacing: false,
                invalidateOnRefresh: true,
              },
              defaults: { ease: "none" },
            })
            .to("[data-hero-content]", { yPercent: -18, autoAlpha: 0, duration: hold * 0.7 }, 0)
            .fromTo("[data-hero-media]", { clipPath: frame() }, { clipPath: "inset(0px 0px 0px 0px round 0px)", duration: hold, ease: "power2.inOut" }, 0)
            .fromTo("[data-hero-scroll]", { x: 0, y: 0, xPercent: 29.5, yPercent: 8 }, { xPercent: 0, yPercent: 0, duration: hold, ease: "power2.inOut" }, 0)
            .to("[data-hero-scroll]", { scale: 1.12, yPercent: 6, duration: 1 }, hold)
            .to("[data-hero-dim]", { opacity: 0.65, duration: 1 }, hold);
        } else if (hero) {
          const heroTl = gsap.timeline({
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
              pin: true,
              pinSpacing: false,
            },
            defaults: { ease: "none" },
          });
          heroTl
            .to("[data-hero-content]", { yPercent: -14, autoAlpha: 0.1 }, 0)
            .to("[data-hero-scroll]", { scale: 1.14, yPercent: 7 }, 0)
            .to("[data-hero-dim]", { opacity: 0.65 }, 0);
        }

        /* ------------------------------------------------ Titres ligne à ligne */
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            aria: el.matches("h1, h2, h3, h4, h5, h6") ? "auto" : "none",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 108,
                duration: 1.1,
                ease: "expo.out",
                stagger: 0.09,
                scrollTrigger: { trigger: el, start: "top 86%", once: true },
              });
            },
          });
        });

        /* ------------------------------------------------ Apparitions simples */
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 26,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((parent) => {
          gsap.from(parent.children, {
            y: 22,
            autoAlpha: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.05,
            scrollTrigger: { trigger: parent, start: "top 88%", once: true },
          });
        });

        /* ------------------------------------- Images : volet qui s'ouvre + dézoom */
        gsap.utils.toArray<HTMLElement>("[data-reveal-img]").forEach((el) => {
          if (el.getClientRects().length === 0) return;
          const inner = el.firstElementChild;
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
          tl.fromTo(
            el,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" },
          );
          if (inner) tl.from(inner, { scale: 1.3, duration: 1.8, ease: "expo.out" }, 0.15);
        });

        /* ------------------------- Grand texte : les mots s'allument au défilement */
        gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
          const split = SplitText.create(el, { type: "words", aria: "none" });
          gsap.fromTo(
            split.words,
            { opacity: 0.16 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 45%", scrub: true },
            },
          );
        });

        /* --------------------------- Ligne géante qui glisse avec le défilement */
        gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
          const right = el.dataset.drift === "right";
          gsap.fromTo(
            el,
            { xPercent: right ? -28 : 0 },
            {
              xPercent: right ? 0 : -28,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        /* ------------------- Fenêtre qui s'ouvre jusqu'au plein écran (carte) */
        gsap.utils.toArray<HTMLElement>("[data-expand]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: desktop ? "inset(10% 16% 10% 16% round 40px)" : "inset(6% 5% 6% 5% round 24px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 90%", end: "center 55%", scrub: true },
            },
          );
        });

        /* ---------------- Cartes empilées : la précédente recule sous la suivante */
        gsap.utils.toArray<HTMLElement>("[data-stack]").forEach((stack) => {
          const cards = Array.from(stack.children) as HTMLElement[];
          cards.slice(0, -1).forEach((card, i) => {
            gsap.to(card, {
              scale: 0.9,
              yPercent: -4,
              transformOrigin: "50% 0%",
              ease: "none",
              scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 30%", scrub: true },
            });
          });
        });

        /* ------------------------------------------- Trait qui se remplit */
        gsap.utils.toArray<HTMLElement>("[data-progress]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleY: 0 },
            {
              scaleY: 1,
              transformOrigin: "50% 0%",
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top 75%", end: "bottom 60%", scrub: true },
            },
          );
        });

        /* ------------- Défilement horizontal épinglé (desktop uniquement) */
        const unpinned: HTMLElement[] = [];
        if (desktop) {
          gsap.utils.toArray<HTMLElement>("[data-hscroll]").forEach((section) => {
            const track = section.querySelector<HTMLElement>("[data-hscroll-track]");
            if (!track) return;
            section.classList.add("is-hscroll");
            unpinned.push(section);
            const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
            const move = gsap.to(track, {
              x: () => -distance(),
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: () => `+=${distance()}`,
                pin: true,
                scrub: true,
                invalidateOnRefresh: true,
                // L'épinglage ajoute de la hauteur : il doit être calculé avant les déclencheurs suivants.
                refreshPriority: 1,
              },
            });
            // Parallaxe des images à l'intérieur du parcours horizontal.
            section.querySelectorAll<HTMLElement>("[data-hscroll-parallax]").forEach((img) => {
              gsap.fromTo(
                img,
                { xPercent: -10 },
                {
                  xPercent: 10,
                  ease: "none",
                  scrollTrigger: {
                    trigger: img.parentElement,
                    containerAnimation: move,
                    start: "left right",
                    end: "right left",
                    scrub: true,
                  },
                },
              );
            });
          });
        }

        /* ------------------------------------------------------ Parallaxe */
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          // Un parent masqué (display: none, ex. FAQ en mobile) fait échouer ScrollTrigger.
          if (!el.parentElement || el.parentElement.getClientRects().length === 0) return;
          gsap.fromTo(
            el,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        /* ---------------------------------- Profondeur : vitesses différentes */
        if (desktop) {
          gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
            const d = (1 - parseFloat(el.dataset.speed || "1")) * 260;
            if (!d) return;
            gsap.fromTo(
              el,
              { y: -d / 2 },
              {
                y: d / 2,
                ease: "none",
                scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          });
        }

        /* ------------------------------- Panneaux qui montent en se posant */
        gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 90, scale: 0.955 },
            {
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "top 55%", scrub: true },
            },
          );
        });

        /* --------------------------------------------- Chiffres clés */
        // Quatre blocs. Au défilement : ils arrivent d'en bas, inclinés et à des vitesses
        // différentes, puis se posent à plat (scrub). En vue : chiffre qui monte et compte, libellé.
        const figuresList = document.querySelector<HTMLElement>("[data-figures]");
        if (figuresList) {
          const cards = gsap.utils.toArray<HTMLElement>("[data-figure]", figuresList);
          const tilt = [-7, 5, -4, 6];
          cards.forEach((card, i) => {
            gsap.fromTo(
              card,
              { y: 220 + i * 70, rotate: tilt[i % 4], scale: 0.86, transformOrigin: "50% 100%" },
              {
                y: 0,
                rotate: 0,
                scale: 1,
                ease: "power2.out",
                scrollTrigger: { trigger: figuresList, start: "top bottom", end: "top 40%", scrub: 0.8 },
              },
            );
          });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: figuresList, start: "top 65%", once: true },
            defaults: { ease: "expo.out" },
          });
          cards.forEach((card, i) => {
            const value = card.querySelector<HTMLElement>("[data-figure-value]")!;
            const at = i * 0.12;
            tl.from(value, { yPercent: 110, duration: 1.1 }, at).from(
              card.querySelector("[data-figure-text]"),
              { y: 24, autoAlpha: 0, duration: 0.9 },
              at + 0.2,
            );
            const target = Number(value.dataset.count);
            if (target) {
              const n = { v: 0 };
              tl.to(n, { v: target, duration: 1.6, ease: "power3.out", onUpdate: () => (value.textContent = String(Math.round(n.v))) }, at);
            }
          });
        }

        /* ----------------------------- Accroche : les lettres prennent de la présence */
        const statement = document.querySelector<HTMLElement>("[data-statement]");
        if (statement) {
          const chars = gsap.utils
            .toArray<HTMLElement>("[data-statement-words]", statement)
            .flatMap((w) => SplitText.create(w, { type: "words,chars", aria: "none" }).chars);
          gsap.set(chars, { opacity: 0.16 });
          const pill = statement.querySelector<HTMLElement>("[data-statement-pill]")!;
          // Position de la pastille (taille hors transformation) dans la section, en clip-path.
          const pillClip = () => {
            const s = statement.getBoundingClientRect();
            const p = pill.getBoundingClientRect();
            const cx = p.left + p.width / 2 - s.left;
            const cy = p.top + p.height / 2 - s.top;
            const w = pill.offsetWidth / 2;
            const h = pill.offsetHeight / 2;
            return `inset(${cy - h}px ${s.width - cx - w}px ${s.height - cy - h}px ${cx - w}px round ${h}px)`;
          };
          gsap
            .timeline({
              scrollTrigger: {
                trigger: statement,
                start: "top top",
                end: "+=160%",
                pin: true,
                scrub: 0.6,
                invalidateOnRefresh: true,
                refreshPriority: 1, // l'épinglage ajoute de la hauteur : calculé avant les sections suivantes
              },
              defaults: { ease: "none" },
            })
            .fromTo(pill, { scaleX: 0.45 }, { scaleX: 1, duration: 0.6 }, 0)
            .to(chars, { opacity: 1, stagger: 0.03, duration: 0.2 }, 0)
            // La photo de la pastille s'ouvre jusqu'au plein écran.
            .set("[data-statement-fill]", { autoAlpha: 1 }, 1.1)
            .fromTo(
              "[data-statement-fill]",
              { clipPath: () => pillClip() },
              { clipPath: "inset(0px 0px 0px 0px round 0px)", duration: 1, ease: "power2.inOut", immediateRender: false },
              1.1,
            )
            .from("[data-statement-fill-img]", { scale: 1.25, duration: 1.2, ease: "power2.out" }, 1.1)
            .to({}, { duration: 0.3 });
        }

        /* ---------------------------------- Bloc final qui s'élargit */
        gsap.utils.toArray<HTMLElement>("[data-zoom-in]").forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 0.93, y: 40 },
            {
              scale: 1,
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "top 45%", scrub: true },
            },
          );
        });

        /* ---------------------------------- Boutons magnétiques (souris) */
        const cleanups: (() => void)[] = [];
        if (fine) {
          gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
            const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
            const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              xTo((e.clientX - r.left - r.width / 2) * 0.22);
              yTo((e.clientY - r.top - r.height / 2) * 0.32);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            el.addEventListener("pointermove", move);
            el.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              el.removeEventListener("pointermove", move);
              el.removeEventListener("pointerleave", leave);
            });
          });
        }

        return () => {
          cleanups.forEach((fn) => fn());
          unpinned.forEach((section) => section.classList.remove("is-hscroll"));
        };
      },
    );

    // Recalcule les positions quand images et polices sont prêtes.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  return null;
}
