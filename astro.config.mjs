// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Les polices sont téléchargées au build puis servies par le site lui-même.
  fonts: [
    {
      name: 'DM Serif Display',
      cssVariable: '--font-dm-serif',
      provider: fontProviders.google(),
      weights: [400],
      styles: ['normal', 'italic'],
      fallbacks: ['serif']
    },
    {
      name: 'DM Sans',
      cssVariable: '--font-dm-sans',
      provider: fontProviders.google(),
      weights: [400, 500],
      styles: ['normal'],
      fallbacks: ['sans-serif']
    }
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
