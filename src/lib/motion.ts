import type { Variants } from "framer-motion";
import { easing } from "../design/tokens";

/** Variants Framer Motion réutilisables — cohérence des reveals sur tout le site. */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easing.silk } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: easing.soft } },
};

/** Révélation éditoriale : le texte monte derrière un masque + le flou se résout. */
export const maskUp: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.95, ease: easing.lens } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: easing.silk } },
};

/** Conteneur qui décale l'apparition de ses enfants (stagger). */
export const stagger = (gap = 0.1, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** Réglage viewport partagé pour whileInView. */
export const inView = { once: true, amount: 0.25 } as const;

/** Transition de page (entrée/sortie de route). */
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 18 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easing.silk } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.3, ease: easing.soft } },
};
