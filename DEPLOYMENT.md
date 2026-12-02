# Mise en production — WH Studio sur Cloudflare Workers

Le site est un Worker Cloudflare nommé `wh-studio` :

- toutes les pages sauf `/contact/` sont générées au build (HTML statique servi par Cloudflare, sans exécuter le Worker) ;
- seule `/contact/` est rendue à la demande par le Worker, pour traiter le formulaire et envoyer l’e-mail via Cloudflare Email Service (binding `EMAIL`).

| Élément | Valeur |
| --- | --- |
| Adaptateur | `@astrojs/cloudflare` 14 (Astro 7) |
| Configuration Cloudflare | `wrangler.jsonc` |
| Fichiers statiques | `dist/client/` (binding `ASSETS`) |
| Code serveur | `dist/server/` (point d’entrée généré au build) |
| Domaine prévu | `https://whstudio.be` (`SITE_URL` dans `astro.config.mjs`) |
| Node.js | 22.12 ou plus récent (`.nvmrc` : `22`) |

Choix techniques à connaître :

- **Images** : optimisées au build avec sharp (`imageService: 'compile'`). Aucun binding Cloudflare Images n’est nécessaire.
- **Sessions** : désactivées (`session: false`), le site ne les utilise pas. Aucun namespace KV n’est créé.
- **`run_worker_first`** sur `/contact` et `/contact/` : indispensable. Sans lui, les navigateurs reçoivent la page 404 statique au lieu du formulaire.
- **Page 404** : `not_found_handling: "404-page"` sert `dist/client/404.html` pour toute adresse inconnue.
- **Cache** : les fichiers de `/_astro/` (CSS, JS, polices, images) sont servis avec un cache d’un an (`_headers` généré au build). `/contact/` est en `no-store`.

## 1. Prérequis

- Un compte Cloudflare.
- Node.js 22.12+ en local (`node -v`).
- L’envoi d’e-mails Cloudflare activé sur `whstudio.be` (voir § 5).

```sh
npm ci
npx wrangler login     # ouvre le navigateur pour autoriser Wrangler sur votre compte Cloudflare
npx wrangler whoami    # vérifie le compte connecté
```

## 2. Scripts npm

| Commande | Effet |
| --- | --- |
| `npm run dev` | Serveur de développement (http://localhost:4321), exécuté dans `workerd`, le runtime de Cloudflare |
| `npm run check` | Vérification TypeScript / Astro |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Build puis aperçu local dans `workerd`, au plus près de la production |
| `npm run deploy:dry` | Build puis simulation de déploiement (rien n’est publié) |
| `npm run deploy` | Build puis publication sur Cloudflare |
| `npm run cf-typegen` | Génère les types des bindings (`worker-configuration.d.ts`, non versionné) |

## 3. Variables d’environnement et secrets

Les deux variables sont déclarées dans `astro.config.mjs` (`astro:env`, contexte serveur, accès secret) et lues par `src/lib/mailer.ts` :

| Nom | Contenu |
| --- | --- |
| `CONTACT_TO_EMAIL` | Boîte qui reçoit les demandes : une adresse de destination **vérifiée** dans Cloudflare : `contact@whstudio.be` (messagerie OVHcloud) |
| `CONTACT_FROM_EMAIL` | Adresse d’expédition sur le domaine activé, ex. `site@whstudio.be` (sans nom : « Site WH Studio » est ajouté par le code) |

Tant qu’une des deux manque (ou que le binding `EMAIL` est absent), le formulaire reste affiché mais désactivé, avec un message explicite. Elles sont lues **à l’exécution** : il n’est pas nécessaire de reconstruire le site après les avoir modifiées.

### En local

```sh
cp .dev.vars.example .dev.vars   # puis remplissez les valeurs
npm run dev
```

`.dev.vars` est ignoré par Git. Pour `npm run preview`, le build copie `.dev.vars` dans `dist/server/` (dossier lui aussi ignoré par Git, et jamais envoyé par `wrangler deploy`). Ne laissez pas de vraies clés dans `.dev.vars` sur une machine partagée.

### En production

Les valeurs ne figurent **jamais** dans `wrangler.jsonc` ni dans le dépôt. Enregistrez-les comme secrets du Worker (chaque commande demande la valeur de façon masquée) :

```sh
npx wrangler secret put CONTACT_TO_EMAIL
npx wrangler secret put CONTACT_FROM_EMAIL
npx wrangler secret list   # vérifie (les valeurs ne sont jamais affichées)
```

Alternative : tableau de bord Cloudflare → Workers & Pages → `wh-studio` → Settings → Variables and Secrets → type « Secret ».

Les secrets restent en place d’un déploiement à l’autre. Si le Worker n’existe pas encore, `wrangler secret put` le crée ; il est plus clair de faire d’abord le premier déploiement (§ 4), puis d’ajouter les secrets.

## 4. Publier

### Premier déploiement (depuis votre poste)

```sh
npm ci
npm run check
npm run deploy:dry     # contrôle : un seul binding attendu, env.ASSETS
npm run deploy
```

Le site est alors en ligne sur `https://wh-studio.<votre-sous-domaine>.workers.dev`. Ajoutez les secrets (§ 3) puis testez `/contact/` sur cette adresse.

### Déploiements automatiques depuis GitHub (facultatif)

Tableau de bord Cloudflare → Workers & Pages → `wh-studio` → Settings → Builds → Connect, dépôt `EthanPiazza/wh-studio`, branche `main` :

| Réglage | Valeur |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |
| Variable de build | `NODE_VERSION` = `22` (facultatif : `.nvmrc` est déjà lu) |

Les secrets du § 3 ne sont pas des variables de build : ils restent définis sur le Worker. Chaque `git push` sur `main` déclenchera alors un déploiement.

## 5. Cloudflare Email Service (envoi des e-mails)

Le binding `send_email` nommé `EMAIL` est déclaré dans `wrangler.jsonc` : aucune clé API n’est nécessaire.

1. Tableau de bord Cloudflare → Compute → Email Service → Email Sending → Onboard Domain → `whstudio.be`. Cloudflare ajoute les enregistrements DNS d’envoi (bounce, DKIM, DMARC si absent).
2. Email Service → Email Routing → Destination Addresses : ajoutez `contact@whstudio.be` et validez-la via le lien reçu. Les enregistrements MX restent chez OVH : n’activez pas l’Email Routing sur le domaine.
3. Enregistrez `contact@whstudio.be` dans `CONTACT_TO_EMAIL` et une adresse `@whstudio.be` dans `CONTACT_FROM_EMAIL`.

L’envoi vers une adresse de destination vérifiée est gratuit, sur tous les forfaits.

## 6. Domaine `whstudio.be`

À faire seulement quand vous êtes prêt à basculer (modifie le DNS) :

1. Le domaine doit être une zone active de votre compte Cloudflare (serveurs de noms chez Cloudflare).
2. Workers & Pages → `wh-studio` → Settings → Domains & Routes → Add → Custom domain → `whstudio.be` (et `www.whstudio.be` si souhaité, avec une redirection vers le domaine principal).
3. Cloudflare crée l’enregistrement DNS et le certificat HTTPS.

Si le domaine final change, mettez à jour `SITE_URL` dans `astro.config.mjs` puis redéployez : URL canoniques, Open Graph, sitemap et `robots.txt` en dépendent.

## 7. Vérifications après publication

- [ ] `https://whstudio.be/`, une page d’expertise et une page de prestation s’affichent (polices, images, animations).
- [ ] `https://whstudio.be/a-propos` redirige vers `/a-propos/`.
- [ ] `https://whstudio.be/page-inexistante/` affiche la page 404 du site, avec le code 404.
- [ ] `https://whstudio.be/robots.txt` et `https://whstudio.be/sitemap-index.xml` répondent.
- [ ] `/contact/` : un envoi réel arrive dans la boîte `CONTACT_TO_EMAIL`, la réponse « Merci » s’affiche.
- [ ] `npx wrangler tail` (ou Observability dans le tableau de bord) ne montre pas d’erreur `[contact]`.
- [ ] Google Search Console : propriété `whstudio.be`, soumission de `sitemap-index.xml`.

## 8. Contenus à compléter avant la mise en ligne

Ces points ne relèvent pas de la technique mais de vos informations légales ; le site affiche « À compléter » tant qu’ils manquent (`src/config/site.ts`) :

- **Hébergeur** (`site.host`) pour les mentions légales : désormais Cloudflare.
- **Politique de confidentialité**, rubrique « Formulaire » : prestataires (Cloudflare pour l’hébergement, l’envoi et les journaux du Worker, OVHcloud pour la messagerie), personnes ayant accès, durée de conservation.
- Coordonnées, BCE et TVA de l’entreprise.

## Dépannage

| Symptôme | Cause probable |
| --- | --- |
| `/contact/` affiche la page 404 | `run_worker_first` absent de `wrangler.jsonc` |
| Formulaire désactivé en production | Un des deux secrets manque (`npx wrangler secret list`) |
| Message d’échec après l’envoi | Domaine d’envoi non activé ou destinataire non vérifié : `npx wrangler tail` affiche `[contact] Envoi impossible (E_…)` avec le code Cloudflare |
| 403 à l’envoi du formulaire | Contrôle d’origine d’Astro : le formulaire doit être envoyé depuis le même domaine |
| Build en échec sur Cloudflare | Version de Node inférieure à 22.12 : définir `NODE_VERSION=22` |
