import { defineConfig } from 'vite';
import { sections, clubDirectory } from './src/data/navigation.js';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'category-pages',
      enforce: 'post',
      generateBundle(_, bundle) {
        // Give static hosts an entry point for each direct URL.
        const html = bundle['index.html'].source;
        for (const page of [...sections, clubDirectory]) {
          this.emitFile({
            type: 'asset',
            fileName: page.id + '/index.html',
            source: html.replace(/<title>.*?<\/title>/, '<title>' + page.title + ' | LazSoc</title>'),
          });
        }
      },
    },
  ],
  server: { host: '0.0.0.0' },
});
