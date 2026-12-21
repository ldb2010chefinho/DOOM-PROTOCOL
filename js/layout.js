// Monta o "esqueleto" comum a todas as páginas (máscara, header, menu lateral,
// rodapé, busca...). Cada página só precisa ter um <main> com o seu conteúdo.
// Carrega DEPOIS de modulos-data.js e ANTES de app.js.
(function () {
  const body = document.body;
  const raiz = body.dataset.raiz || '';      // '' no índice, '../' dentro de /modulos
  const atual = body.dataset.modulo || '';   // '01' na página do módulo 01; vazio no índice
  const noIndice = !atual;

  // Link para uma âncora do índice (funciona de qualquer página)
  const linkIndice = (ancora) => (noIndice ? '' : raiz + 'index.html') + ancora;
  // Link para um módulo: página própria, se existir; senão âncora no índice
  const linkModulo = (m) => (m.pagina ? raiz + m.pagina : linkIndice('#mod' + m.num));

  const NAV_HEADER = `
    <li><a href="${linkIndice('#modulos')}">Protocolos</a></li>
    <li><a href="${linkIndice('#mod16')}">Arsenal</a></li>
    <li><a href="${linkIndice('#mod17')}">Trajetória</a></li>
  `;

  const NAV_SIDEBAR =
    `<li><a href="${linkIndice('#inicio')}"${noIndice ? ' class="active"' : ''}>Terminal Central</a></li>` +
    MODULOS.map((m) =>
      `<li><a href="${linkModulo(m)}"${m.num === atual ? ' class="active" aria-current="page"' : ''}>` +
      `<span class="mod-check" data-mod="${m.num}" role="checkbox" aria-checked="false" aria-label="Marcar Módulo ${m.num} como concluído" tabindex="0"></span> ` +
      `Módulo ${m.num} <span class="mod-number">${m.rotulo}</span></a></li>`
    ).join('');

  // Navegação anterior/próximo (só nas páginas de módulo)
  function montarPager() {
    if (noIndice) return '';
    const i = MODULOS.findIndex((m) => m.num === atual);
    const ant = MODULOS[i - 1];
    const prox = MODULOS[i + 1];
    const esq = ant
      ? `<a class="pager-link" href="${linkModulo(ant)}"><small>← Anterior</small>Módulo ${ant.num} — ${ant.titulo}</a>`
      : `<a class="pager-link" href="${linkIndice('#modulos')}"><small>← Voltar</small>Índice de protocolos</a>`;
    const dir = prox
      ? `<a class="pager-link next" href="${linkModulo(prox)}"><small>Próximo →</small>Módulo ${prox.num} — ${prox.titulo}</a>`
      : `<a class="pager-link next" href="${linkIndice('#modulos')}"><small>Fim →</small>Índice de protocolos</a>`;
    return `<nav class="pager" aria-label="Navegação entre módulos">${esq}${dir}</nav>`;
  }

  const MASCARA = `<!-- Máscara do Doom: definida uma vez, reutilizada com <use href="#doom-mask"> -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="dm-hood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2a8a30"/><stop offset=".45" stop-color="#14501a"/><stop offset="1" stop-color="#051608"/>
    </linearGradient>
    <linearGradient id="dm-fold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="dm-steel" x1="0" y1="0" x2="1" y2=".7">
      <stop offset="0" stop-color="#eef3f7"/><stop offset=".3" stop-color="#aab6c2"/><stop offset=".65" stop-color="#6b7785"/><stop offset="1" stop-color="#2b333d"/>
    </linearGradient>
    <linearGradient id="dm-steel-dark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#66717d"/><stop offset="1" stop-color="#1f262e"/>
    </linearGradient>
    <linearGradient id="dm-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f7df8a"/><stop offset=".5" stop-color="#c9a227"/><stop offset="1" stop-color="#6b5214"/>
    </linearGradient>
    <radialGradient id="dm-vig" cx=".5" cy=".42" r=".62">
      <stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/>
    </radialGradient>
    <radialGradient id="dm-eye" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#f2fff1"/><stop offset=".3" stop-color="#4dff63"/><stop offset=".65" stop-color="#1fae35" stop-opacity=".55"/><stop offset="1" stop-color="#1fae35" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dm-rivet" cx=".35" cy=".3" r=".8">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#9aa6b2"/><stop offset="1" stop-color="#2b333d"/>
    </radialGradient>
    <filter id="dm-blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.2"/></filter>

    <path id="dm-face" d="M100 36 C72 36 55 60 55 92 C55 118 63 140 78 157 L86 184 C88 192 93 197 100 197 C107 197 112 192 114 184 L122 157 C137 140 145 118 145 92 C145 60 128 36 100 36 Z"/>
    <clipPath id="dm-face-clip"><use href="#dm-face"/></clipPath>
    <path id="dm-open" d="M100 28 C66 28 46 58 46 98 C46 130 58 154 74 172 L84 204 L116 204 L126 172 C142 154 154 130 154 98 C154 58 134 28 100 28 Z"/>

    <!-- metade esquerda dos detalhes; a direita é o espelho -->
    <g id="dm-side">
      <!-- costura da testa -->
      <path d="M62 66 C70 54 84 46 100 44" fill="none" stroke="#1b222b" stroke-opacity=".5" stroke-width="1.2"/>
      <path d="M62 67.5 C70 55.5 84 47.5 100 45.5" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/>
      <!-- sobrancelha -->
      <path d="M56 82 L99 95 L99 104 L59 91 Z" fill="url(#dm-steel-dark)" stroke="#10151b" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M57 82.6 L98 95.2" stroke="#e1e9f0" stroke-opacity=".6" stroke-width=".9"/>
      <!-- órbita escura -->
      <path d="M62 94 L99 105 L99 117 L68 109 Z" fill="#04080a"/>
      <!-- brilho do olho -->
      <circle class="doom-eye" cx="82" cy="105" r="19" fill="url(#dm-eye)"/>
      <path d="M65 96.5 L97 106 L97 112 L70 105 Z" fill="#b8ffbf"/>
      <path d="M67 98 L95 106.6 L95 109 L70 103 Z" fill="#fff" opacity=".85"/>
      <!-- maçã do rosto -->
      <path d="M60 114 C60 134 70 150 86 161" fill="none" stroke="#10151b" stroke-opacity=".6" stroke-width="1.6"/>
      <path d="M62 114 C62 133 71 148 87 158.5" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width=".9"/>
      <!-- rebites -->
      <g stroke="#10151b" stroke-width=".7">
        <circle cx="70" cy="60" r="2.4" fill="url(#dm-rivet)"/>
        <circle cx="62" cy="75" r="2.4" fill="url(#dm-rivet)"/>
        <circle cx="62" cy="127" r="2.4" fill="url(#dm-rivet)"/>
        <circle cx="72" cy="146" r="2.4" fill="url(#dm-rivet)"/>
      </g>
    </g>
  </defs>

  <symbol id="doom-mask" viewBox="0 0 200 240">
    <!-- capa e capuz -->
    <path d="M100 6 C56 6 26 38 22 92 C20 124 26 152 16 192 L10 238 L190 238 L184 192 C174 152 180 124 178 92 C174 38 144 6 100 6 Z" fill="url(#dm-hood)" stroke="#030d05" stroke-width="2"/>
    <g id="dm-folds">
      <path d="M32 96 C38 150 30 192 22 238 L46 238 C46 192 54 150 42 100 Z" fill="url(#dm-fold)"/>
      <path d="M60 150 C62 180 56 210 52 238 L66 238 C70 210 72 180 70 156 Z" fill="url(#dm-fold)" opacity=".7"/>
    </g>
    <g transform="translate(200 0) scale(-1 1)">
      <path d="M32 96 C38 150 30 192 22 238 L46 238 C46 192 54 150 42 100 Z" fill="url(#dm-fold)"/>
      <path d="M60 150 C62 180 56 210 52 238 L66 238 C70 210 72 180 70 156 Z" fill="url(#dm-fold)" opacity=".7"/>
    </g>
    <path d="M100 9 C60 9 32 40 28 92" fill="none" stroke="#7bea88" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>
    <!-- abertura sombria do capuz -->
    <use href="#dm-open" fill="#020805"/>
    <use href="#dm-open" fill="none" stroke="#3ddc52" stroke-opacity=".55" stroke-width="1.4"/>
    <use href="#dm-open" fill="none" stroke="#3ddc52" stroke-opacity=".5" stroke-width="3" filter="url(#dm-blur)"/>

    <!-- gorjal de aço + broche -->
    <path d="M62 194 C80 206 120 206 138 194 L152 238 L48 238 Z" fill="url(#dm-steel-dark)" stroke="#0b1015" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M74 213 H126 M66 225 H134" stroke="#0b1015" stroke-opacity=".55" stroke-width="1.4"/>
    <path d="M100 206 L114 222 L100 238 L86 222 Z" fill="url(#dm-gold)" stroke="#4a3a0c" stroke-width="1.3" stroke-linejoin="round"/>
    <circle cx="100" cy="222" r="4.6" fill="#14501a" stroke="#4a3a0c" stroke-width=".8"/>
    <circle cx="100" cy="222" r="3" fill="#4dff63"/>
    <circle cx="99" cy="221" r="1" fill="#fff"/>

    <!-- placa facial -->
    <use href="#dm-face" fill="url(#dm-steel)" stroke="#0b1015" stroke-width="1.8" stroke-linejoin="round"/>
    <g clip-path="url(#dm-face-clip)">
      <rect x="40" y="30" width="120" height="175" fill="url(#dm-vig)"/>
      <ellipse cx="84" cy="66" rx="16" ry="24" fill="#fff" opacity=".16" filter="url(#dm-blur)"/>
      <!-- costura central -->
      <path d="M100 38 V82" stroke="#1b222b" stroke-opacity=".45" stroke-width="1.2"/>
      <path d="M101.2 38 V82" stroke="#fff" stroke-opacity=".3" stroke-width=".8"/>
    </g>

    <use href="#dm-side"/>
    <use href="#dm-side" transform="translate(200 0) scale(-1 1)"/>

    <!-- nariz -->
    <path d="M100 100 L93 142 C93 148 97 152 100 152 C103 152 107 148 107 142 Z" fill="#7a8694" stroke="#10151b" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M100 102 L94.5 141 C94.5 146 97.5 150 100 150 Z" fill="#dfe7ee" opacity=".55"/>
    <path d="M100 102 L105.5 141 C105.5 146 102.5 150 100 150 Z" fill="#1b222b" opacity=".6"/>
    <path d="M94 149 L90 154 M106 149 L110 154" stroke="#080c10" stroke-width="2.2" stroke-linecap="round"/>

    <!-- boca -->
    <rect x="83" y="163" width="34" height="10" rx="3" fill="#080c10" stroke="#1b222b" stroke-width="1"/>
    <path d="M88.5 164.5 V171.5 M94.2 164.5 V171.5 M100 164.5 V171.5 M105.8 164.5 V171.5 M111.5 164.5 V171.5" stroke="#8795a3" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M87 182 Q100 188 113 182" fill="none" stroke="#10151b" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round"/>
  </symbol>
</svg>`;
  const HEADER = `<header>
  <div class="header-left">
    <button class="menu-toggle" id="menuToggle" aria-label="Abrir menu de módulos" aria-expanded="false">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
    </button>
    <div class="logo">
      <svg class="logo-emblem" viewBox="0 0 200 240" role="img" aria-label="Máscara do Doctor Doom"><use href="#doom-mask"/></svg>
      DOOM PROTOCOL <span>| Instituto de Treinamento Latveriano</span>
    </div>
  </div>
  <ul class="nav-links">${NAV_HEADER}</ul>
  <div class="header-right">
    <button class="search-trigger" id="searchTrigger" aria-label="Buscar conteúdo (Ctrl+K)">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <span class="search-trigger-label">Buscar</span>
      <kbd>Ctrl K</kbd>
    </button>
    <div class="status-badge">● SISTEMA SEGURO</div>
  </div>
</header>`;
  const SIDEBAR = `<aside class="sidebar" id="sidebar">
    <div class="clearance-panel">
      <div class="clearance-label">Nível de Acesso</div>
      <div class="clearance-rank" id="clearanceRank">SÚDITO</div>
    </div>
    <div class="overall-progress">
      <div class="overall-progress-label">
        <span>Progresso geral</span>
        <span id="overallProgressText">0/17</span>
      </div>
      <div class="progress-wrap"><div class="progress-fill" id="overallProgressFill" style="width:0%"></div></div>
    </div>
    <div class="sidebar-title">Índice de Acesso</div>
    <ul class="sidebar-nav" id="sidebarNav">${NAV_SIDEBAR}</ul>
    <div class="reset-progress-wrap">
      <button class="reset-progress-btn" id="resetProgressBtn" type="button">Resetar progresso</button>
      <div class="save-indicator" id="saveIndicator">Progresso salvo neste navegador</div>
    </div>
  </aside>`;
  const RODAPE = `<footer>
      <p>◈ DOOM PROTOCOL v1.0 | Instituto de Treinamento Latveriano</p>
      <p>Por ordem de Doom. Acesso autorizado. Todos os protocolos monitorados.</p>
      <p class="fan-note">Projeto de fã e fins educacionais. Latvéria e Doctor Doom pertencem à Marvel; sem afiliação.</p>
    </footer>`;
  const CELEBRACAO = `<div class="celebration-banner" id="celebrationBanner">
  <span class="celebration-banner-icon">🏆</span>
  <div class="celebration-banner-text">
    <strong>O REINO O RECONHECE</strong>
    Todos os 17 módulos concluídos. Título concedido: MESTRE DE LATVÉRIA.
  </div>
  <button class="celebration-close" id="celebrationClose" aria-label="Fechar">✕</button>
</div>`;
  const BUSCA = `<div class="search-overlay" id="searchOverlay">
  <div class="search-modal" role="dialog" aria-modal="true" aria-label="Buscar no site">
    <div class="search-input-wrap">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input type="text" id="searchInput" placeholder="Buscar comandos, conceitos, módulos... (ex: nmap, XSS, criptografia)" autocomplete="off">
      <kbd>ESC</kbd>
    </div>
    <div class="search-results" id="searchResults">
      <div class="search-empty">Digite para buscar em todos os 17 módulos — títulos, comandos e conceitos.</div>
    </div>
  </div>
</div>`;
  const TOPO = `<button class="back-to-top" id="backToTop" aria-label="Voltar ao topo">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
</button>`;

  const main = document.querySelector('main');
  body.insertAdjacentHTML('afterbegin', MASCARA + HEADER + '<div class="sidebar-overlay" id="sidebarOverlay"></div>');

  const container = document.createElement('div');
  container.className = 'container';
  main.before(container);
  container.insertAdjacentHTML('afterbegin', SIDEBAR);
  container.appendChild(main);

  main.insertAdjacentHTML('beforeend', montarPager() + RODAPE);
  body.insertAdjacentHTML('beforeend', CELEBRACAO + BUSCA + TOPO);
})();
