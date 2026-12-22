import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// evita instalar @types/node só por causa de uma variável
declare const process: { env: Record<string, string | undefined> };

// No GitHub Pages o site fica em /DOOM-PROTOCOL/; na Vercel, na raiz do domínio
// (a Vercel define a variável VERCEL durante o build).
export default defineConfig({
  base: process.env.VERCEL ? '/' : '/DOOM-PROTOCOL/',
  plugins: [react()],
});
