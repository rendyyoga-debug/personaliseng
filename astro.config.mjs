// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';

export default defineConfig({
  // Ganti dengan domain Anda setelah punya domain sendiri
  site: 'https://yogarendy.vercel.app',
  integrations: [react(), markdoc(), keystatic()],
  adapter: vercel(),
});
