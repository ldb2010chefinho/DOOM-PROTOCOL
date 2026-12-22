import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';

// A ordem importa: tema de código primeiro, depois o estilo do site, depois o tema Doom.
import 'highlight.js/styles/base16/eighties.css';
import './styles/style.css';
import './styles/doom-theme.css';
import './styles/refino.css';
import './styles/arte.css';

import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* HashRouter: URLs como /#/modulo/03 funcionam no GitHub Pages sem configuração extra */}
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);

// Permite instalar como app e abrir sem internet (só no site publicado)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`);
}
