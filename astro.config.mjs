// @ts-check

import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://portfolio-alizee-bompan.vercel.app',
  // Les pages confidentielles (projets clients) restent hors du sitemap
  integrations: [sitemap({ filter: (page) => !page.includes('/project-ux/arcelormittal') }), react()],

  // Pphatton est chargée via @font-face dans src/styles/global.css : les templates
  // référencent la police par son nom littéral (font-['Pphatton',...]), incompatible
  // avec l'API `fonts` native d'Astro qui génère un nom de famille hashé unique.

  // La barre d'outils de développement d'Astro se plaçait sous le dock, en bas de l'écran
  devToolbar: { enabled: false },

  vite: {
    plugins: [tailwindcss()],
  },
});