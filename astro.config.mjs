// @ts-check
import { defineConfig, envField, fontProviders } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// ⚠️ Domaine provisoire (non confirmé) : à remplacer par l'adresse définitive.
// Utilisé pour les URL canoniques, Open Graph, le sitemap et robots.txt.
const SITE_URL = 'https://whstudio.be';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  // Pages statiques ; seule /contact/ est rendue à la demande pour traiter le formulaire.
  adapter: cloudflare({
    // Images optimisées au build (sharp), comme auparavant : aucun binding Cloudflare Images requis.
    imageService: 'compile',
  }),
  // Le site n'utilise pas Astro.session : pas de namespace KV ni de cookie de session.
  session: false,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/roue/'),
      customPages: [`${SITE_URL}/contact/`],
    }),
  ],
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_TO_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_FROM_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  image: {
    layout: 'constrained',
  },
  // Polices auto-hébergées (téléchargées au build).
  fonts: [
    {
      name: 'DM Serif Display',
      cssVariable: '--font-dm-serif',
      provider: fontProviders.google(),
      weights: [400],
      styles: ['normal', 'italic'],
      fallbacks: ['serif'],
    },
    {
      name: 'DM Sans',
      cssVariable: '--font-dm-sans',
      provider: fontProviders.google(),
      weights: [400, 500],
      styles: ['normal'],
      fallbacks: ['sans-serif'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
