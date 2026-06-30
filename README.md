# Studio Lumière — site démo (Nexova)

Site vitrine **premium, scroll-driven** pour un studio de photographie d'art & de
commande (Lyon). Démo de savoir-faire Nexova, pensée pour être **capturée** (le haut
de l'accueil est « screenshot-ready »).

Signature : **le fondu photographique au scroll** — des photographies plein écran qui
se fondent l'une dans l'autre (crossfade + zoom/parallaxe pilotés au scroll), comme on
tourne les pages d'un grand livre de tirages.

## Stack

- **Vite + React + TypeScript**
- **Tailwind CSS** (design tokens centralisés)
- **Framer Motion** (toutes les animations)
- **Lenis** (smooth scroll inertiel)
- **react-router-dom** (pages + transitions)

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:5192
npm run build    # typecheck + build de production -> dist/
npm run preview  # prévisualiser le build (port 5192)
```

Port de dev : **5192**.

## Pages

`/` Accueil (la vitrine) · `/portfolio` · `/studio` (à propos) · `/seances` (tarifs) ·
`/contact` (réservation). Mentions légales / confidentialité / cookies en modale
(pied de page).

## Où déposer les vraies photos

Toutes les images sont **centralisées** dans `public/media/` et **décrites dans un seul
fichier de données** : `src/content/gallery.ts` (`{ src, alt, serie, lieu, annee, ratio }`).

Pour remplacer une photo : déposez votre fichier dans `public/media/` (mêmes noms pour un
remplacement direct, ou modifiez `src` dans `gallery.ts`). Aucune autre modification de
code n'est nécessaire.

- `public/media/hero.jpg` — photographie d'ouverture (hero plein écran)
- `public/media/gallery/01..06` — séquence du fondu au scroll (signature)
- `public/media/series/*` — visuels des 4 univers (Portraits, Mode, Mariage, Marques)
- `public/media/studio-work.jpg`, `still-camera.jpg`, `portrait-2.jpg`, `prod-*` — visuels secondaires

> **Note démo.** Les visuels actuels sont des **placeholders photographiques curés**
> (banque libre), unifiés par un grade sombre éditorial (`.graded` dans `index.css`).
> À remplacer par les vrais tirages du studio. Des visuels **sur mesure** (lumière
> exacte ivoire/or sur encre) peuvent être générés ultérieurement (Nano Banana) lorsque
> le quota d'API est disponible.

## Textes & charte

- Contenu éditorial : `src/content/site.ts` (offres, témoignages, coordonnées…)
- Textes légaux : `src/content/legal.ts`
- Design tokens : `src/design/tokens.ts` + `tailwind.config.ts` (couleurs, easings)
- Variants d'animation : `src/lib/motion.ts`

## Contact / réservation

Le formulaire (`src/pages/Contact.tsx`) gère validation, chargement, succès et erreur.
Sans backend, il bascule sur un **fallback `mailto:`**. Pour brancher un backend, définir
`VITE_CONTACT_ENDPOINT` (POST JSON) dans un `.env` — le build ne casse pas sans clé.

## Déploiement

Prévu pour **Vercel** (SPA fallback via `vercel.json`). `npm run build` → `dist/`.

## Accessibilité & perf

Contrastes lisibles, navigation clavier (menu, modales, lightbox), alternatives textuelles
sur les photos, `prefers-reduced-motion` respecté (fondus/parallaxes atténués). Animations
sur `transform`/`opacity` (60 fps), images en `lazy-loading`.
