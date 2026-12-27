import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const PORT = 9000;

const spa404Fallback = (): Plugin => ({
    name: 'spa-404-fallback',
    enforce: 'post',
    generateBundle(_options, bundle) {
        const indexHtml = bundle['index.html'];
        if (indexHtml && indexHtml.type === 'asset') {
            this.emitFile({
                type: 'asset',
                fileName: '404.html',
                source: indexHtml.source,
            });
        }
    },
});

export default defineConfig({
    plugins: [react(), spa404Fallback()],
    server: { port: PORT },
    preview: { port: PORT },
});
