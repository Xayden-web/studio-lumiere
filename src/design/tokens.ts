/**
 * Design tokens centralisés — source unique de vérité (couleurs, timings, easings).
 * Couleurs alignées avec tailwind.config.ts. À réutiliser dans les variants
 * Framer Motion pour garder une cohérence absolue avec la charte « Lumière ».
 */

export const palette = {
  ink: "#0E0D10",
  noir: "#14131A",
  onyx: "#1C1A22",
  coal: "#232029",
  ivory: "#F3EFE7",
  cream: "#E7E1D6",
  ash: "#A8A199",
  slate: "#6E6A63",
  gold: "#C9A24B",
  amber: "#B8893E",
  bronze: "#8C6A33",
} as const;

/** Courbes d'accélération « optique » : ouverture vive, fermeture posée et soyeuse. */
export const easing = {
  silk: [0.22, 1, 0.36, 1] as [number, number, number, number],
  lens: [0.16, 1, 0.3, 1] as [number, number, number, number],
  soft: [0.4, 0, 0.2, 1] as [number, number, number, number],
};

/** Durées de référence (s) pour homogénéiser les transitions. */
export const duration = {
  fast: 0.35,
  base: 0.7,
  slow: 1.1,
} as const;
