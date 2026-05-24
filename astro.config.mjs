import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://rafalkaliszczuk.github.io',
  base: '/porfolio-page',
  integrations: [],
  vite: {
    plugins: [tailwindcss()],
  },
});