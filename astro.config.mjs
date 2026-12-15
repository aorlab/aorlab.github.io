// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aorlab.com',
  // Inline the page CSS: one less render-blocking request
  build: { inlineStylesheets: 'always' },
});
