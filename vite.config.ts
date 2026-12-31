import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
// The finished site is one file: docs/index.html
export default defineConfig({ base: './', plugins: [react(), viteSingleFile()], build: { outDir: 'docs', assetsInlineLimit: 1e8 } });
