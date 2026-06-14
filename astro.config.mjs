import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sinconta.com',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    cacheDir: process.env.TEMP ? `${process.env.TEMP}/vite-sinconta` : undefined
  }
});
