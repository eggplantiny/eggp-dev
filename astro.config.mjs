import fs from 'node:fs';
import { defineConfig, passthroughImageService } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

const melGrammar = JSON.parse(fs.readFileSync(new URL('./src/shiki/mel.tmLanguage.json', import.meta.url), 'utf-8'));
const melLanguage = {
  name: 'mel',
  scopeName: 'source.mel',
  ...melGrammar,
};

export default defineConfig({
  site: 'https://eggp.dev',
  output: 'static',
  // Readers who trim an English part address still reach the contents.
  redirects: { '/en/30months': '/en/fiction/' },
  adapter: vercel({ entrypointResolution: 'auto' }),
  integrations: [sitemap(), react()],
  image: {
    service: passthroughImageService(),
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      langs: [melLanguage],
      langAlias: {
        manifesto: 'mel',
        MEL: 'mel',
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
