import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://adamdingman.net',
  vite: { plugins: [tailwindcss()] },
});
