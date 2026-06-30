import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Lenis = défilement inertiel « beurré ». Indispensable au rendu fluide du
 * fondu photographique au scroll : Framer Motion `useScroll` lit la position
 * mise à jour par Lenis ; les deux coexistent sans conflit.
 * Respecte prefers-reduced-motion (smoothWheel désactivé).
 */

let instance: Lenis | null = null;

export function useLenis() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (x: number) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
      smoothWheel: !reduce,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    instance = lenis;
    if (import.meta.env.DEV) {
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    }

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      instance = null;
    };
  }, []);
}

/** Accès à l'instance Lenis (pour stop/start lors d'un menu plein écran). */
export function getLenis() {
  return instance;
}

/** Remet le scroll en haut, instantanément (changement de route). */
export function scrollTop() {
  if (instance) {
    instance.scrollTo(0, { immediate: true });
  } else {
    window.scrollTo(0, 0);
  }
}

/** Défilement fluide vers un élément (CTA, ancres) avec offset header. */
export function scrollToEl(target: string | HTMLElement, offset = -80) {
  if (instance) {
    instance.scrollTo(target, { offset, duration: 1.3 });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}
