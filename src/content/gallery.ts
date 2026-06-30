/**
 * DONNÉES IMAGES — source unique de vérité du portfolio.
 * Pour remplacer une photo : déposer le nouveau fichier dans /public/media
 * (même nom, ou met à jour `src` ici). Tout le site lit ce fichier.
 *
 * NB (démo Nexova) : photographies placeholder curées (libres, thématisées),
 * unifiées par un grade sombre éditorial en CSS. À remplacer par les vrais
 * tirages du studio — aucune autre modification de code nécessaire.
 */

export type Serie = "Portraits" | "Mode & éditorial" | "Mariage" | "Marques";

export type Photo = {
  id: string;
  src: string;
  alt: string;
  serie: Serie;
  lieu: string;
  annee: number;
  /** ratio largeur/hauteur natif (pour le layout masonry du portfolio) */
  ratio: number;
};

/** Photo d'ouverture plein écran (hero). */
export const HERO: Photo = {
  id: "hero",
  src: "/media/hero.jpg",
  alt: "Portrait féminin en clair-obscur, lumière chaude effleurant le visage",
  serie: "Portraits",
  lieu: "Lyon",
  annee: 2025,
  ratio: 1.5,
};

/**
 * SÉQUENCE DU FONDU PHOTOGRAPHIQUE AU SCROLL (signature du site).
 * Ordre = rythme cinématique : on tourne les pages d'un grand livre de tirages.
 */
export const GALLERY: Photo[] = [
  {
    id: "g1",
    src: "/media/gallery/01-portrait.jpg",
    alt: "Portrait masculin en clair-obscur sur fond d'encre",
    serie: "Portraits",
    lieu: "Lyon · Atelier des Subsistances",
    annee: 2025,
    ratio: 1.5,
  },
  {
    id: "g2",
    src: "/media/gallery/02-mode.jpg",
    alt: "Éditorial mode, voile sombre et lumière rasante",
    serie: "Mode & éditorial",
    lieu: "Paris · 11e",
    annee: 2024,
    ratio: 1.5,
  },
  {
    id: "g3",
    src: "/media/gallery/03-mode-mouv.jpg",
    alt: "Silhouette en mouvement, manteau et lumière de rue",
    serie: "Mode & éditorial",
    lieu: "Lyon · Presqu'île",
    annee: 2025,
    ratio: 1.5,
  },
  {
    id: "g4",
    src: "/media/gallery/04-mariage.jpg",
    alt: "Couple de mariés au crépuscule, contre-jour ambré",
    serie: "Mariage",
    lieu: "Domaine des Sources",
    annee: 2024,
    ratio: 1.5,
  },
  {
    id: "g5",
    src: "/media/gallery/05-marques.jpg",
    alt: "Nature morte — boîtier argentique et tirages, lumière d'atelier",
    serie: "Marques",
    lieu: "Studio · Quai Saint-Vincent",
    annee: 2025,
    ratio: 1.5,
  },
  {
    id: "g6",
    src: "/media/gallery/06-mariage-bouquet.jpg",
    alt: "Détail de mariage — bouquet dans une lumière intime",
    serie: "Mariage",
    lieu: "Lyon",
    annee: 2024,
    ratio: 1.5,
  },
];

export type SerieCard = {
  serie: Serie;
  slug: string;
  cover: string;
  alt: string;
  count: number;
  baseline: string;
  /** taille dans la grille bento asymétrique */
  span: "lg" | "md" | "sm";
};

/** Aperçu des univers — grille éditoriale asymétrique (bento maîtrisé). */
export const SERIES: SerieCard[] = [
  {
    serie: "Portraits",
    slug: "portraits",
    cover: "/media/series/portraits.jpg",
    alt: "Portrait en clair-obscur",
    count: 42,
    baseline: "Le visage, mis à nu par la lumière.",
    span: "lg",
  },
  {
    serie: "Mode & éditorial",
    slug: "mode",
    cover: "/media/series/mode.jpg",
    alt: "Éditorial mode",
    count: 28,
    baseline: "La matière, le geste, l'attitude.",
    span: "md",
  },
  {
    serie: "Mariage",
    slug: "mariage",
    cover: "/media/series/mariage.jpg",
    alt: "Détail de mariage, alliances",
    count: 36,
    baseline: "L'instant qu'on ne rejoue pas.",
    span: "md",
  },
  {
    serie: "Marques",
    slug: "marques",
    cover: "/media/series/marques.jpg",
    alt: "Photographie de marque, nature morte",
    count: 19,
    baseline: "Donner un visage à une maison.",
    span: "sm",
  },
];

/** Collections complètes par série — page Portfolio (masonry). */
export const PORTFOLIO: Photo[] = [
  GALLERY[0],
  { id: "p1", src: "/media/portrait-2.jpg", alt: "Portrait masculin, regard frontal, faible profondeur de champ", serie: "Portraits", lieu: "Studio", annee: 2025, ratio: 0.8 },
  GALLERY[1],
  GALLERY[2],
  { id: "p2", src: "/media/series/mode.jpg", alt: "Mode — manteau rouge en mouvement", serie: "Mode & éditorial", lieu: "Lyon", annee: 2024, ratio: 0.75 },
  GALLERY[3],
  { id: "p3", src: "/media/wed-bouquet.jpg", alt: "Mariage — bouquet et lumière douce", serie: "Mariage", lieu: "Lyon", annee: 2024, ratio: 0.8 },
  { id: "p4", src: "/media/series/mariage.jpg", alt: "Mariage — alliances et mains", serie: "Mariage", lieu: "Domaine des Sources", annee: 2024, ratio: 1.5 },
  GALLERY[4],
  { id: "p5", src: "/media/prod-shoe.jpg", alt: "Marque — produit en lumière contrastée", serie: "Marques", lieu: "Studio", annee: 2025, ratio: 1.4 },
  { id: "p6", src: "/media/prod-watch.jpg", alt: "Marque — détail horloger", serie: "Marques", lieu: "Studio", annee: 2025, ratio: 1.0 },
  { id: "p7", src: "/media/still-camera.jpg", alt: "Nature morte — matériel argentique", serie: "Marques", lieu: "Studio", annee: 2025, ratio: 1.5 },
];

export const SERIE_FILTERS: Serie[] = ["Portraits", "Mode & éditorial", "Mariage", "Marques"];
