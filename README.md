# WH Studio — site internet

Site de l’agence WH Studio : création web, photographie, drone et audiovisuel, marketing et communication.
Astro 7, TypeScript, Tailwind CSS 4, adaptateur Cloudflare (`@astrojs/cloudflare`), hébergé sur Cloudflare Workers.

## Lancer le projet

```sh
npm install
npm run dev        # http://localhost:4321 (runtime Cloudflare workerd)
npm run check      # vérification TypeScript / Astro
npm run build      # build de production dans dist/
npm run preview    # build puis aperçu local dans workerd
npm run deploy     # build puis publication sur Cloudflare (voir DEPLOYMENT.md)
```

## Modifier les contenus

| Quoi | Où |
| --- | --- |
| Coordonnées, BCE, TVA, adresse, réseaux sociaux, hébergeur, lien de réservation | `src/config/site.ts` |
| Les 4 expertises et leurs prestations (`enabled: false` pour en masquer une) | `src/data/expertises.ts` |
| Les 17 pages de prestation (textes, FAQ, étapes, fourchettes de prix `PRICES` ; `enabled: false` retire la page) | `src/data/services.ts` |
| Réalisations (démonstrations et futurs projets clients) | `src/data/projects.ts` |
| Méthode et secteurs d’activité | `src/data/agency.ts` |
| Mentions légales et politique de confidentialité | `src/pages/mentions-legales.astro`, `src/pages/politique-de-confidentialite.astro` |
| Couleurs, typographie, espacements, animations | `src/styles/global.css` |

Une valeur laissée `undefined` n’est jamais inventée : elle est masquée ou signalée « À compléter ».
Toute modification de contenu nécessite un nouveau `npm run build` puis un redéploiement.

## Remplacer les photos

Chaque emplacement photo a un identifiant, listé avec son texte alternatif dans `src/data/media.ts`
(ex. `accueil-principale`, `photographie-immobiliere`, `sites-vitrines`…).

1. Déposez le fichier dans `src/assets/media/` en le nommant d’après l’identifiant : `src/assets/media/accueil-principale.jpg` (jpg, png, webp ou avif).
2. Adaptez si besoin le texte alternatif dans `src/data/media.ts`.
3. Relancez le build : l’image est redimensionnée et convertie en AVIF/WebP automatiquement.

Utilisez des fichiers de 2 400 px de large au minimum. Tant qu’aucun fichier n’existe, un cadre neutre indique la photo attendue.
N’utilisez que vos propres images ou des images dont vous détenez les droits, et ne présentez jamais une image de banque d’images comme une réalisation.

## Ajouter une réalisation client

Dans `src/data/projects.ts`, ajoutez un objet `kind: 'client'` avec `title`, `client`, `categories`, `summary`, `media`, `alt`, `year` et `body` (paragraphes).
La page `/realisations/<slug>/` est générée automatiquement. Publiez un projet uniquement avec l’accord du client.

## Formulaire de contact

La page `/contact/` est rendue par le serveur : validation côté client et côté serveur, champ piège, délai minimal de remplissage, limite de 5 envois par IP et par 10 minutes, contrôle d’origine (Astro).
Les e-mails partent via Cloudflare Email Service (binding `EMAIL` dans `wrangler.jsonc`). En local, copiez `.dev.vars.example` en `.dev.vars` ; en production, enregistrez-les comme secrets Cloudflare (voir `DEPLOYMENT.md`) :

- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL` (adresse `@whstudio.be`, domaine activé dans Email Service)

Sans ces deux variables, le formulaire est visible mais désactivé, avec un message explicite. Aucun envoi n’est jamais simulé.
Avant activation, complétez la rubrique « Formulaire » de la politique de confidentialité (prestataire, personnes ayant accès, durée de conservation).

## Déploiement

Voir [`DEPLOYMENT.md`](DEPLOYMENT.md) (Cloudflare Workers, secrets, domaine).

La limite d’envois du formulaire est stockée en mémoire, par instance de Worker : c’est un frein simple, pas une garantie stricte.
