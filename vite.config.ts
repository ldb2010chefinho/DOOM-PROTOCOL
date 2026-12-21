import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base` precisa ser o nome do repositório para funcionar no GitHub Pages
// (https://<usuario>.github.io/DOOM-PROTOCOL/).
export default defineConfig({
  base: '/DOOM-PROTOCOL/',
  plugins: [react()],
});
