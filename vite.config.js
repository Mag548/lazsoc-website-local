import { defineConfig } from 'vite';
import { sections, clubDirectory, waterloo } from './src/data/navigation.js';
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
        for (const page of [...sections, clubDirectory, waterloo]) {
          this.emitFile({
            type: 'asset',
            fileName: page.id + '/index.html',
            source: (page.description ? html.replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${page.description}">`) : html)
              .replace(/<title>.*?<\/title>/, '<title>' + page.title + ' | LazSoc</title>'),
          });
        }
      },
    },
  ],
  server: { host: '0.0.0.0' },
});
