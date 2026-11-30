# WH Studio — règles permanentes du projet

Agence digitale, créative et audiovisuelle (création web, photographie, drone et audiovisuel, marketing et communication), active principalement à Namur, en Wallonie et en Belgique.

Voir aussi `AGENTS.md` (commandes Astro).

## Stack

- Astro 7, TypeScript, Tailwind CSS 4 (plugin Vite), adaptateur `@astrojs/cloudflare` (Cloudflare Workers, config `wrangler.jsonc`, voir `DEPLOYMENT.md`).
- Pages statiques par défaut ; seule `/contact/` est rendue à la demande (traitement du formulaire).
- Pas de bibliothèque d'animation : CSS + un petit script `IntersectionObserver`.
- Lancer : `npm run dev` ; vérifier : `npm run check` puis `npm run build`.

## Où modifier quoi

| Sujet | Fichier |
| --- | --- |
| Coordonnées, BCE/TVA, réseaux, zone, réservation | `src/config/site.ts` |
| Expertises et prestations (activer/désactiver) | `src/data/expertises.ts` |
| Sous-pages de prestation et fourchettes de prix (`PRICES`) | `src/data/services.ts` |
| Réalisations | `src/data/projects.ts` |
| Emplacements photo (texte alternatif, cadrage) | `src/data/media.ts` + fichiers dans `src/assets/media/` |
| Couleurs, typographie, espacements, animations | `src/styles/global.css` (tokens `@theme`) |

Une valeur inconnue reste `undefined` : l'interface la masque ou affiche « À compléter ». Ne jamais inventer de coordonnées, de clients, d'avis, de chiffres ou de certifications.

## Direction artistique

- Charte graphique WH Studio (prime sur toute autre proposition) : crème `#F5F1EA`, anthracite `#242424`, brun doré `#A77D58` (accent décoratif, jamais pour du petit texte sur crème). Gris toujours teintés chaud, dérivés de l'anthracite.
- DM Serif Display pour les titres (graisse 400, interlettrage resserré), DM Sans pour le reste (400 courant, 500 pour boutons et menus).
- Éditorial : grille 12 colonnes, compositions asymétriques, grands espaces, index numérotés (01, 02…), légendes photo sous les images. La photographie fait partie de la composition.
- Fond sombre (anthracite) réservé aux moments forts (contact final, footer) ; l'accent y est éclairci (`accent-soft`).

## Interdits (anti-slop)

Dégradés, néon, glow, orbes, glassmorphism, bento grids, badges au-dessus des titres, boutons pilule, icônes dans des carrés colorés, rangées de trois cartes identiques, ombres lourdes, émojis, fausses statistiques / témoignages / logos / avis, carrousels automatiques, curseurs personnalisés, titres systématiquement centrés, bordures autour de tout, texte en gras partout.
Rédaction : pas de slogans creux (« propulsez », « libérez votre potentiel », « solutions innovantes et sur mesure »…). Phrases simples, concrètes, vouvoiement, français de Belgique.

## Règles UI

- Paragraphes alignés à gauche, 55–75 caractères max (`max-w-prose` / `measure`).
- Casse de phrase partout (menus, boutons, labels). Alignement sur la baseline quand des tailles différentes cohabitent.
- Plus d'espace au-dessus d'un titre qu'en dessous. Espacements tirés de l'échelle Tailwind, pas de valeurs arbitraires par composant.
- Boutons : intitulé qui décrit l'action, padding horizontal > vertical, cible ≥ 44 px, états hover / active / focus-visible / disabled / chargement. Un seul CTA principal visible par zone.
- Formulaires : label visible au-dessus, obligatoire/facultatif explicite, erreur sous le champ (texte + bordure, jamais la couleur seule), valeurs conservées, validation client **et** serveur, jamais de succès simulé.
- États vides : expliquer, orienter, proposer une action.
- WCAG 2.2 AA, navigation clavier, `prefers-reduced-motion` respecté, aucun traceur ni cookie non essentiel.

## Qualité

- Pas de duplication : composants dans `src/components/{layout,sections,ui}`, logique dans `src/lib`.
- Commentaires au strict minimum, uniquement pour ce qui n'est pas évident.
- Avant de livrer : `npm run check`, `npm run build`, contrôle visuel 320 → 1920 px, aucun débordement horizontal, aucune erreur console.
