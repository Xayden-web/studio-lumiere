/**
 * CONTENU ÉDITORIAL — source unique de vérité (textes, coordonnées, offres,
 * témoignages). Aucune chaîne en dur dans les composants : tout vient d'ici.
 */

export const brand = {
  name: "Studio Lumière",
  wordmarkA: "Studio",
  wordmarkB: "Lumière",
  baseline: "Photographie d'art & de commande",
  city: "Lyon",
  tagline: "La lumière révèle. Nous la capturons.",
} as const;

export const contact = {
  email: "contact@studio-lumiere.fr",
  phone: "+33 4 72 00 00 00",
  phoneHref: "tel:+33472000000",
  address: "8 quai Saint-Vincent, 69001 Lyon",
  instagram: "https://www.instagram.com/studiolumiere",
  instagramHandle: "@studiolumiere",
  hours: "Sur rendez-vous · du mardi au samedi",
} as const;

export const nav = [
  { label: "Accueil", to: "/" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Le studio", to: "/studio" },
  { label: "Séances & tarifs", to: "/seances" },
  { label: "Contact", to: "/contact" },
] as const;

export const cta = {
  primary: "Réserver une séance",
  primaryTo: "/contact",
  secondary: "Voir le portfolio",
  secondaryTo: "/portfolio",
} as const;

/** Profession de foi — section « Le studio » sur l'accueil. */
export const manifesto = {
  eyebrow: "Le studio",
  title: "Nous ne photographions pas des sujets. Nous révélons des présences.",
  body: [
    "Studio Lumière est né d'une obsession : ce moment, fugace, où la lumière cesse d'éclairer un visage pour se mettre à le raconter. Un studio d'art et de commande, à Lyon, qui aborde chaque commande — un portrait, une collection, un mariage, une marque — comme une œuvre singulière.",
    "Lumière naturelle domptée, tirages soignés, direction patiente : nous travaillons peu d'images, mais nous les travaillons longtemps. Ce qui reste sur le mur ne se démode pas.",
  ],
  signature: "Camille Véra — fondatrice & photographe",
} as const;

/** À propos — page « Le studio ». */
export const about = {
  eyebrow: "La photographe",
  name: "Camille Véra",
  role: "Fondatrice · directrice artistique · photographe",
  intro:
    "Quinze ans derrière l'objectif, de la mode éditoriale parisienne aux mariages confidentiels du Beaujolais. Camille fonde Studio Lumière en 2017 pour réunir ces mondes sous une même exigence : une image qui tient, des années plus tard, sans une ride.",
  paragraphs: [
    "Formée à l'argentique avant le numérique, elle garde de cet héritage le goût de la lenteur : peu de déclenchements, beaucoup de regard. Chaque séance commence par une conversation — comprendre qui l'on photographie avant de savoir comment.",
    "Le studio, installé sur les quais de Saône, conjugue lumière du jour orientée nord et un parc d'éclairage de cinéma. De la prise de vue au tirage fine-art, tout est mené sous le même toit, à la main.",
  ],
  facts: [
    { k: "Fondé en", v: "2017" },
    { k: "Séances / an", v: "120+" },
    { k: "Basé à", v: "Lyon 1er" },
    { k: "Tirages", v: "Fine-art, faits main" },
  ],
  gear: [
    "Moyen format numérique 100 Mpx",
    "Optiques fixes — 35 / 80 / 110 mm",
    "Éclairage cinéma & lumière naturelle nord",
    "Tirage pigmentaire sur Hahnemühle",
  ],
  distinctions: [
    "Sélection — Festival du Portrait, Arles 2023",
    "Publication — AD Magazine, série « Maisons »",
    "Lauréate — Prix de la jeune photographie, Lyon 2019",
  ],
} as const;

export type Formule = {
  id: string;
  serie: string;
  prix: string;
  duree: string;
  pitch: string;
  inclus: string[];
  vedette?: boolean;
};

/** Séances & tarifs — fourchettes indicatives, remplaçables. */
export const formules: Formule[] = [
  {
    id: "portrait",
    serie: "Portrait",
    prix: "à partir de 390 €",
    duree: "1 h 30 en studio",
    pitch: "Un portrait d'art, pour soi, sa famille ou son entreprise.",
    inclus: [
      "Préparation & direction artistique",
      "1 h 30 de prise de vue en studio",
      "10 images retouchées haute définition",
      "Galerie privée en ligne",
    ],
  },
  {
    id: "mode",
    serie: "Mode & éditorial",
    prix: "sur devis",
    duree: "½ à 1 journée",
    pitch: "Lookbook, campagne, série éditoriale — pour créateurs et magazines.",
    inclus: [
      "Repérage & moodboard partagé",
      "Équipe (HMC, stylisme) sur demande",
      "Sélection éditoriale 20 à 60 images",
      "Cession de droits adaptée à l'usage",
    ],
    vedette: true,
  },
  {
    id: "mariage",
    serie: "Mariage",
    prix: "à partir de 1 890 €",
    duree: "Journée complète",
    pitch: "Le récit d'une journée, photographié avec discrétion et tenue.",
    inclus: [
      "Rendez-vous de préparation",
      "Présence continue, des préparatifs à la soirée",
      "300+ images, coffret de tirages fine-art",
      "Galerie privée & livre album en option",
    ],
  },
  {
    id: "marque",
    serie: "Marque",
    prix: "sur devis",
    duree: "Selon projet",
    pitch: "Donner un visage à une maison : produits, équipe, lieux, image de marque.",
    inclus: [
      "Atelier de cadrage de la direction artistique",
      "Production & post-production complètes",
      "Banque d'images déclinable web & print",
      "Accompagnement sur la durée",
    ],
  },
];

export const reviews = {
  rating: 4.9,
  count: 94,
  source: "Google",
  items: [
    {
      name: "Marine D.",
      role: "Portrait de famille",
      quote:
        "On cherchait une belle photo. On est repartis avec un tableau. Camille saisit ce qu'on ne sait pas montrer de soi.",
      stars: 5,
    },
    {
      name: "Atelier Noé",
      role: "Marque — maroquinerie",
      quote:
        "Nos produits n'avaient jamais aussi bien existé en image. La direction lumière a transformé toute notre identité visuelle.",
      stars: 5,
    },
    {
      name: "Julie & Thomas",
      role: "Mariage — Domaine des Sources",
      quote:
        "Présente sans jamais être là. Les images ont la pudeur exacte de notre journée. On les regarde encore, deux ans après.",
      stars: 5,
    },
    {
      name: "Sébastien R.",
      role: "Portrait corporate",
      quote:
        "Je déteste être pris en photo. C'est la première fois que je me reconnais. Direction d'une douceur redoutable.",
      stars: 5,
    },
  ],
} as const;

/** Étapes — comment se passe une séance (page Séances). */
export const process = [
  {
    n: "01",
    titre: "La conversation",
    texte: "On échange sur l'intention, les références, l'usage des images. Rien n'est laissé au hasard.",
  },
  {
    n: "02",
    titre: "La lumière",
    texte: "Repérage, moodboard, choix des optiques et de l'éclairage. La séance est écrite avant d'être vécue.",
  },
  {
    n: "03",
    titre: "La séance",
    texte: "Direction patiente, peu de déclenchements, beaucoup de regard. On cherche la présence, pas la pose.",
  },
  {
    n: "04",
    titre: "Le tirage",
    texte: "Sélection à deux, retouche fine-art, livraison en galerie privée et tirages faits main.",
  },
] as const;

export const seo = {
  home: {
    title: "Studio Lumière — Photographie d'art & de commande · Lyon",
    description:
      "Studio de photographie à Lyon : portraits, mode & éditorial, mariages, marques. La lumière révèle, nous la capturons. Réservez votre séance.",
  },
  portfolio: {
    title: "Portfolio — Studio Lumière",
    description: "Séries de photographie : portraits, mode & éditorial, mariages, marques. Studio Lumière, Lyon.",
  },
  studio: {
    title: "Le studio — Studio Lumière",
    description: "Camille Véra & Studio Lumière : démarche, matériel, distinctions. Photographie d'art & de commande à Lyon.",
  },
  seances: {
    title: "Séances & tarifs — Studio Lumière",
    description: "Formules portrait, mode, mariage et marque. Ce qui est inclus, fourchettes de prix indicatives. Studio Lumière, Lyon.",
  },
  contact: {
    title: "Contact & réservation — Studio Lumière",
    description: "Réservez votre séance au Studio Lumière, Lyon. Formulaire, email, Instagram.",
  },
} as const;
