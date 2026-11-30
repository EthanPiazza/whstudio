# Mise en production — WH Studio sur Cloudflare Workers

Le site est un Worker Cloudflare nommé `wh-studio` :

- toutes les pages sauf `/contact/` sont générées au build (HTML statique servi par Cloudflare, sans exécuter le Worker) ;
- seule `/contact/` est rendue à la demande par le Worker, pour traiter le formulaire et envoyer l’e-mail via Resend.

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
- Un compte Resend avec le domaine d’envoi vérifié (voir § 5).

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

Les trois variables sont déclarées dans `astro.config.mjs` (`astro:env`, contexte serveur, accès secret) et lues par `src/lib/mailer.ts` :

| Nom | Contenu |
| --- | --- |
| `RESEND_API_KEY` | Clé API Resend (`re_…`), droit « Sending access » suffisant |
| `CONTACT_TO_EMAIL` | Adresse qui reçoit les demandes |
| `CONTACT_FROM_EMAIL` | Expéditeur sur le domaine vérifié, ex. `WH Studio <site@whstudio.be>` |

Tant qu’une des trois manque, le formulaire reste affiché mais désactivé, avec un message explicite. Elles sont lues **à l’exécution** : il n’est pas nécessaire de reconstruire le site après les avoir modifiées.

### En local

```sh
cp .dev.vars.example .dev.vars   # puis remplissez les valeurs
npm run dev
```

`.dev.vars` est ignoré par Git. Pour `npm run preview`, le build copie `.dev.vars` dans `dist/server/` (dossier lui aussi ignoré par Git, et jamais envoyé par `wrangler deploy`). Ne laissez pas de vraies clés dans `.dev.vars` sur une machine partagée.

### En production

Les valeurs ne figurent **jamais** dans `wrangler.jsonc` ni dans le dépôt. Enregistrez-les comme secrets du Worker (chaque commande demande la valeur de façon masquée) :

```sh
npx wrangler secret put RESEND_API_KEY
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

## 5. Resend (envoi des e-mails)

1. Resend → Domains → ajoutez `whstudio.be` (ou un sous-domaine d’envoi, ex. `mail.whstudio.be`).
2. Ajoutez dans la zone DNS les enregistrements fournis par Resend (DKIM, SPF / MX de retour), puis attendez la vérification.
3. Créez une clé API, puis enregistrez-la avec `wrangler secret put RESEND_API_KEY`.
4. `CONTACT_FROM_EMAIL` doit utiliser ce domaine vérifié.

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
- **Politique de confidentialité**, rubrique « Formulaire » : prestataires (Resend pour l’envoi, Cloudflare pour l’hébergement et les journaux du Worker), personnes ayant accès, durée de conservation.
- Coordonnées, BCE et TVA de l’entreprise.

## Dépannage

| Symptôme | Cause probable |
| --- | --- |
| `/contact/` affiche la page 404 | `run_worker_first` absent de `wrangler.jsonc` |
| Formulaire désactivé en production | Un des trois secrets manque (`npx wrangler secret list`) |
| Message d’échec après l’envoi | Clé Resend invalide ou domaine d’expéditeur non vérifié : `npx wrangler tail` affiche `[contact] Resend a répondu 4xx` |
| 403 à l’envoi du formulaire | Contrôle d’origine d’Astro : le formulaire doit être envoyé depuis le même domaine |
| Build en échec sur Cloudflare | Version de Node inférieure à 22.12 : définir `NODE_VERSION=22` |
