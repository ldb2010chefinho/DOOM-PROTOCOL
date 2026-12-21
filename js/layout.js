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
      <stop offset="0" stop-color="#2a8a30"/><stop offset=".5" stop-color="#14501a"/><stop offset="1" stop-color="#051608"/>
    </linearGradient>
    <linearGradient id="dm-fold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="dm-steel" x1="0" y1="0" x2="1" y2=".8">
      <stop offset="0" stop-color="#f1f5f8"/><stop offset=".3" stop-color="#b3bec9"/><stop offset=".65" stop-color="#707c8a"/><stop offset="1" stop-color="#2b333d"/>
    </linearGradient>
    <linearGradient id="dm-steel-dark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7a8693"/><stop offset=".5" stop-color="#47515c"/><stop offset="1" stop-color="#1c232b"/>
    </linearGradient>
    <linearGradient id="dm-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f7df8a"/><stop offset=".5" stop-color="#c9a227"/><stop offset="1" stop-color="#6b5214"/>
    </linearGradient>
    <radialGradient id="dm-vig" cx=".5" cy=".42" r=".62">
      <stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/>
    </radialGradient>
    <radialGradient id="dm-eye" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#f2fff1"/><stop offset=".3" stop-color="#4dff63"/><stop offset=".65" stop-color="#1fae35" stop-opacity=".5"/><stop offset="1" stop-color="#1fae35" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dm-rivet" cx=".35" cy=".3" r=".8">
      <stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#9aa6b2"/><stop offset="1" stop-color="#2b333d"/>
    </radialGradient>
    <filter id="dm-blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.2"/></filter>

    <path id="dm-face" d="M100 40 L126 45 L143 66 L146 96 L140 122 L128 142 L118 160 L111 176 L100 181 L89 176 L82 160 L72 142 L60 122 L54 96 L57 66 L74 45 Z"/>
    <clipPath id="dm-face-clip"><use href="#dm-face"/></clipPath>
    <path id="dm-open" d="M100 26 C70 26 52 46 50 74 L48 110 C48 130 58 150 70 164 L84 192 L116 192 L130 164 C142 150 152 130 152 110 L150 74 C148 46 130 26 100 26 Z"/>

    <!-- ombreira de armadura (lado esquerdo; o direito é o espelho) -->
    <g id="dm-pauld">
      <path d="M3 180 C3 156 22 146 48 150 L68 176 L60 208 L3 214 Z" fill="url(#dm-steel-dark)" stroke="#0b1015" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M8 178 C10 160 24 152 46 155" fill="none" stroke="#e1e9f0" stroke-opacity=".5" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M14 196 L56 190" stroke="#0b1015" stroke-opacity=".5" stroke-width="1.4"/>
      <circle cx="18" cy="184" r="2.6" fill="url(#dm-rivet)" stroke="#10151b" stroke-width=".7"/>
      <circle cx="40" cy="170" r="2.6" fill="url(#dm-rivet)" stroke="#10151b" stroke-width=".7"/>
    </g>

    <!-- detalhes do rosto (lado esquerdo; o direito é o espelho) -->
    <g id="dm-side">
      <!-- planos da face -->
      <path d="M57 104 L76 118 L82 150 L72 142 L60 122 Z" fill="#fff" opacity=".13"/>
      <path d="M62 66 L100 54" fill="none" stroke="#1b222b" stroke-opacity=".45" stroke-width="1.2"/>
      <path d="M62 67.5 L100 55.5" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/>
      <path d="M74 146 L90 169" fill="none" stroke="#1b222b" stroke-opacity=".5" stroke-width="1.2"/>
      <path d="M62 126 L78 118" fill="none" stroke="#1b222b" stroke-opacity=".35" stroke-width="1"/>
      <!-- sobrancelha em V -->
      <path d="M55 78 L99 93 L99 104 L57 91 Z" fill="url(#dm-steel-dark)" stroke="#10151b" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M56 78.8 L98 93.6" stroke="#e1e9f0" stroke-opacity=".65" stroke-width=".9"/>
      <!-- órbita e olho -->
      <path d="M60 93 L99 105 L99 117 L66 109 Z" fill="#04080a"/>
      <circle class="doom-eye" cx="82" cy="107" r="17" fill="url(#dm-eye)"/>
      <path d="M65 98.5 L97 108 L97 113 L69 106 Z" fill="#b8ffbf"/>
      <path d="M67 99.8 L95 108.4 L95 110.6 L70 104.4 Z" fill="#fff" opacity=".85"/>
      <!-- rebites -->
      <g stroke="#10151b" stroke-width=".7">
        <circle cx="66" cy="68" r="2.4" fill="url(#dm-rivet)"/>
        <circle cx="59" cy="114" r="2.4" fill="url(#dm-rivet)"/>
        <circle cx="68" cy="132" r="2.4" fill="url(#dm-rivet)"/>
        <circle cx="79" cy="150" r="2.4" fill="url(#dm-rivet)"/>
      </g>
    </g>
  </defs>

  <symbol id="doom-mask" viewBox="0 0 200 240">
    <!-- capuz e capa -->
    <path d="M100 10 C64 10 40 34 38 70 C36 98 30 124 18 148 L2 178 L2 238 L198 238 L198 178 L182 148 C170 124 164 98 162 70 C160 34 136 10 100 10 Z" fill="url(#dm-hood)" stroke="#030d05" stroke-width="2"/>
    <path d="M34 100 C40 140 32 196 24 238 L46 238 C46 190 54 146 44 104 Z" fill="url(#dm-fold)"/>
    <g transform="translate(200 0) scale(-1 1)"><path d="M34 100 C40 140 32 196 24 238 L46 238 C46 190 54 146 44 104 Z" fill="url(#dm-fold)"/></g>
    <path d="M100 12 C66 12 44 34 41 68" fill="none" stroke="#7bea88" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>
    <!-- abertura sombria do capuz -->
    <use href="#dm-open" fill="#020805"/>
    <use href="#dm-open" fill="none" stroke="#3ddc52" stroke-opacity=".55" stroke-width="1.4"/>
    <use href="#dm-open" fill="none" stroke="#3ddc52" stroke-opacity=".5" stroke-width="3" filter="url(#dm-blur)"/>

    <!-- ombreiras e gorjal -->
    <use href="#dm-pauld"/>
    <use href="#dm-pauld" transform="translate(200 0) scale(-1 1)"/>
    <path d="M66 170 L134 170 L152 214 L48 214 Z" fill="url(#dm-steel-dark)" stroke="#0b1015" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M80 178 L120 178 L100 208 Z" fill="#06100a" stroke="#0b1015" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M58 196 L80 190 M142 196 L120 190" stroke="#0b1015" stroke-opacity=".55" stroke-width="1.4"/>

    <!-- placa facial -->
    <use href="#dm-face" fill="url(#dm-steel)" stroke="#0b1015" stroke-width="1.8" stroke-linejoin="round"/>
    <g clip-path="url(#dm-face-clip)">
      <rect x="40" y="30" width="120" height="160" fill="url(#dm-vig)"/>
      <ellipse cx="86" cy="64" rx="16" ry="20" fill="#fff" opacity=".16" filter="url(#dm-blur)"/>
      <path d="M100 40 V92" stroke="#1b222b" stroke-opacity=".45" stroke-width="1.2"/>
      <path d="M101.2 40 V92" stroke="#fff" stroke-opacity=".3" stroke-width=".8"/>
    </g>
    <use href="#dm-side"/>
    <use href="#dm-side" transform="translate(200 0) scale(-1 1)"/>

    <!-- nariz -->
    <path d="M100 104 L95.5 143 L100 151 L104.5 143 Z" fill="#7a8694" stroke="#10151b" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M100 106 L97 142 L100 148 Z" fill="#e3eaf0" opacity=".6"/>
    <path d="M100 106 L103 142 L100 148 Z" fill="#1b222b" opacity=".6"/>
    <path d="M96 148.5 L92.5 153 M104 148.5 L107.5 153" stroke="#080c10" stroke-width="2.2" stroke-linecap="round"/>

    <!-- boca -->
    <rect x="88" y="159" width="24" height="8.5" rx="2.5" fill="#080c10" stroke="#1b222b" stroke-width="1"/>
    <path d="M92.5 160.5 V166 M96.3 160.5 V166 M100 160.5 V166 M103.7 160.5 V166 M107.5 160.5 V166" stroke="#8795a3" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M90 174 L100 178 L110 174" fill="none" stroke="#10151b" stroke-opacity=".5" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- broche dourado -->
    <path d="M100 196 L113 211 L100 226 L87 211 Z" fill="url(#dm-gold)" stroke="#4a3a0c" stroke-width="1.3" stroke-linejoin="round"/>
    <circle cx="100" cy="211" r="4.6" fill="#14501a" stroke="#4a3a0c" stroke-width=".8"/>
    <circle cx="100" cy="211" r="3" fill="#4dff63"/>
    <circle cx="99" cy="210" r="1" fill="#fff"/>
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
