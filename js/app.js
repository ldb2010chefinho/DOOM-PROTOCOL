// ============================================
// SYNTAX HIGHLIGHTING
// ============================================
if (window.hljs) {
  hljs.highlightAll();
}

// ============================================
// LINKS INTERNOS (ancoras) x LINKS EXTERNOS
// ============================================
// Em vez de um <base target="_blank"> global e fragil, tratamos cada
// link explicitamente: ancoras internas fazem scroll suave na mesma aba,
// links externos (http/https para fora do dominio) abrem em nova aba.
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a[href]').forEach(function(link) {
    const href = link.getAttribute('href');
    if (!href) return;

    if (href.startsWith('#')) {
      link.removeAttribute('target');
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          history.pushState(null, null, href);
          closeSidebar();
        }
      });
    } else if (href.startsWith('http://') || href.startsWith('https://')) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });
});

// ============================================
// ACTIVE SIDEBAR LINK ON SCROLL
// ============================================
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.sidebar-nav a, .nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - 100) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    // Links para outras páginas (ex.: modulos/modulo-01.html) não são âncoras: não mexe neles
    const ehAncora = href.startsWith('#') || href.includes('index.html#');
    if (!ehAncora) return;
    link.classList.remove('active');
    if (href.endsWith('#' + current)) {
      link.classList.add('active');
    }
  });

  // Back to top visibility
  if (scrollY > 600) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

// ============================================
// BACK TO TOP
// ============================================
const backToTop = document.getElementById('backToTop');
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// MOBILE MENU (HAMBURGER)
// ============================================
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');

function openSidebar() {
  sidebar.classList.add('open');
  sidebarOverlay.classList.add('open');
  menuToggle.setAttribute('aria-expanded', 'true');
}
function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}
menuToggle.addEventListener('click', () => {
  if (sidebar.classList.contains('open')) closeSidebar();
  else openSidebar();
});
sidebarOverlay.addEventListener('click', closeSidebar);

// ============================================
// COPIAR CÓDIGO
// ============================================
document.querySelectorAll('pre').forEach(function(pre) {
  const btn = document.createElement('button');
  btn.className = 'copy-btn';
  btn.type = 'button';
  btn.textContent = 'Copiar';
  btn.setAttribute('aria-label', 'Copiar código');
  btn.addEventListener('click', function() {
    const code = pre.querySelector('code');
    const text = code ? code.innerText : pre.innerText;
    navigator.clipboard.writeText(text).then(() => {
      btn.textContent = 'Copiado!';
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = 'Copiar'; btn.classList.remove('copied'); }, 1800);
    }).catch(() => {
      btn.textContent = 'Erro';
      setTimeout(() => { btn.textContent = 'Copiar'; }, 1800);
    });
  });
  pre.appendChild(btn);
});

// ============================================
// PERSISTENCIA (localStorage)
// ============================================
const STORAGE_KEY_PROGRESS = 'doomProtocol.progressoModulos.v1';
const STORAGE_KEY_QUIZ = 'doomProtocol.quizAnswers.v1';
let storageDisponivel = true;

function testarStorage() {
  try {
    const testKey = '__doom_test__';
    localStorage.setItem(testKey, '1');
    localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
}
storageDisponivel = testarStorage();

function salvarProgresso() {
  if (!storageDisponivel) return;
  try {
    localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progressoModulos));
    localStorage.setItem(STORAGE_KEY_QUIZ, JSON.stringify(quizAnswers));
    mostrarIndicadorSalvo();
  } catch (e) {
    storageDisponivel = false;
  }
}

function carregarProgressoSalvo() {
  if (!storageDisponivel) return { progresso: {}, quiz: {} };
  try {
    const progresso = JSON.parse(localStorage.getItem(STORAGE_KEY_PROGRESS) || '{}');
    const quiz = JSON.parse(localStorage.getItem(STORAGE_KEY_QUIZ) || '{}');
    return { progresso, quiz };
  } catch (e) {
    return { progresso: {}, quiz: {} };
  }
}

let saveIndicatorTimeout = null;
function mostrarIndicadorSalvo() {
  const el = document.getElementById('saveIndicator');
  if (!el) return;
  el.classList.add('shown');
  clearTimeout(saveIndicatorTimeout);
  saveIndicatorTimeout = setTimeout(() => el.classList.remove('shown'), 2000);
}

// ============================================
// TRACKER DE PROGRESSO (persistido em localStorage)
// ============================================
const TOTAL_MODULOS = 17;
const progressoModulos = {};

function pad(n) { return String(n).padStart(2, '0'); }

function atualizarProgressoGeral() {
  const concluidos = Object.values(progressoModulos).filter(Boolean).length;
  const pct = Math.round((concluidos / TOTAL_MODULOS) * 100);
  document.getElementById('overallProgressFill').style.width = pct + '%';
  document.getElementById('overallProgressText').textContent = `${concluidos}/${TOTAL_MODULOS}`;
  atualizarNivelDeAcesso(concluidos / TOTAL_MODULOS);
}

const RANKS = [
  { min: 0,    label: 'SÚDITO' },
  { min: 0.26, label: 'GUARDA LATVERIANO' },
  { min: 0.51, label: 'ENGENHEIRO DO REINO' },
  { min: 0.76, label: 'CONSELHEIRO DO TRONO' },
  { min: 1,    label: 'MESTRE DE LATVÉRIA' }
];

let currentRankLabel = null;

function atualizarNivelDeAcesso(fracao, forcarSemAnimacao) {
  let rank = RANKS[0];
  RANKS.forEach(r => { if (fracao >= r.min) rank = r; });

  const rankEl = document.getElementById('clearanceRank');
  const statusBadge = document.querySelector('.status-badge');
  const mudou = rank.label !== currentRankLabel;

  currentRankLabel = rank.label;
  if (rankEl) rankEl.textContent = rank.label;
  if (statusBadge) {
    statusBadge.textContent = '● NÍVEL: ' + rank.label;
    if (mudou && !forcarSemAnimacao) {
      statusBadge.classList.remove('rank-updated');
      void statusBadge.offsetWidth;
      statusBadge.classList.add('rank-updated');
    }
  }
  if (mudou && !forcarSemAnimacao && fracao >= 1) {
    showCelebration();
  }
}

function showCelebration() {
  const banner = document.getElementById('celebrationBanner');
  if (!banner) return;
  banner.classList.add('shown');
  setTimeout(() => banner.classList.remove('shown'), 9000);
}

document.getElementById('celebrationClose')?.addEventListener('click', () => {
  document.getElementById('celebrationBanner').classList.remove('shown');
});

function setModuloConcluido(mod, concluido, semSalvar) {
  progressoModulos[mod] = concluido;

  // Checkbox da sidebar
  const check = document.querySelector(`.mod-check[data-mod="${mod}"]`);
  if (check) {
    check.classList.toggle('done', concluido);
    check.textContent = concluido ? '✓' : '';
    check.setAttribute('aria-checked', concluido ? 'true' : 'false');
  }

  // Botão da seção
  const btn = document.querySelector(`.mark-complete-btn[data-mod="${mod}"]`);
  if (btn) {
    btn.classList.toggle('done', concluido);
    btn.textContent = concluido ? 'Concluído ✓' : 'Marcar concluído';
  }

  // Selo no card do grid interativo
  const cardCheck = document.querySelector(`.module-card-check[data-mod="${mod}"]`);
  if (cardCheck) {
    cardCheck.classList.toggle('done', concluido);
    cardCheck.textContent = concluido ? '✓' : '';
  }

  atualizarProgressoGeral();
  if (!semSalvar) salvarProgresso();
}

document.querySelectorAll('.mark-complete-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    const mod = btn.getAttribute('data-mod');
    setModuloConcluido(mod, !progressoModulos[mod]);
  });
});

function toggleModCheck(check) {
  const mod = check.getAttribute('data-mod');
  setModuloConcluido(mod, !progressoModulos[mod]);
}

document.querySelectorAll('.mod-check').forEach(function(check) {
  check.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    toggleModCheck(check);
  });
  check.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      toggleModCheck(check);
    }
  });
});

// Selo de progresso dentro do card do grid tambem alterna o status ao ser clicado
document.querySelectorAll('.module-card-check').forEach(function(check) {
  check.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    const mod = check.getAttribute('data-mod');
    setModuloConcluido(mod, !progressoModulos[mod]);
  });
});

// Botao de resetar progresso
document.getElementById('resetProgressBtn')?.addEventListener('click', function() {
  const confirmado = window.confirm('Isso vai apagar seu progresso e respostas de quiz salvos neste navegador. Deseja continuar?');
  if (!confirmado) return;

  Object.keys(progressoModulos).forEach(mod => setModuloConcluido(mod, false, true));
  Object.keys(quizAnswers).forEach(mod => delete quizAnswers[mod]);
  document.querySelectorAll('.quiz-container').forEach(container => {
    const mod = container.getAttribute('data-quiz-mod');
    renderQuiz(mod);
  });

  if (storageDisponivel) {
    try {
      localStorage.removeItem(STORAGE_KEY_PROGRESS);
      localStorage.removeItem(STORAGE_KEY_QUIZ);
    } catch (e) { /* ignora */ }
  }
  mostrarIndicadorSalvo();
});

// ============================================
// SEQUENCIA DE BOOT ANIMADA NO HERO
// ============================================
const bootLines = [
  'Conectando ao Instituto de Treinamento de Latvéria ...',
  'Verificando credenciais de súdito ... <span class="ok">OK</span>',
  'Carregando 17 protocolos do reino ... <span class="ok">OK</span>',
  'Por ordem de Doom: acesso concedido.'
];

function runBootSequence() {
  const container = document.getElementById('bootSequence');
  if (!container || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (container) {
      container.innerHTML = bootLines.map(l => `<div class="boot-line shown">${l}</div>`).join('');
    }
    return;
  }

  let i = 0;
  function nextLine() {
    if (i >= bootLines.length) {
      const cursor = document.createElement('span');
      cursor.className = 'boot-cursor';
      container.appendChild(cursor);
      return;
    }
    const line = document.createElement('div');
    line.className = 'boot-line';
    line.innerHTML = bootLines[i];
    container.appendChild(line);
    requestAnimationFrame(() => requestAnimationFrame(() => line.classList.add('shown')));
    i++;
    setTimeout(nextLine, 480);
  }
  nextLine();
}
runBootSequence();

// ============================================
// SCROLL REVEAL (fade/slide ao entrar na tela)
// ============================================
document.querySelectorAll('.card, .table-wrap').forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ============================================
// TILT 3D SUAVE NOS CARDS (com throttle via requestAnimationFrame)
// ============================================
function attachTilt(el) {
  let pendingEvent = null;
  let ticking = false;

  function applyTilt() {
    const e = pendingEvent;
    ticking = false;
    if (!e) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    const rx = ((y / rect.height) - 0.5) * -6;
    const ry = ((x / rect.width) - 0.5) * 6;
    el.style.setProperty('--mx', px + '%');
    el.style.setProperty('--my', py + '%');
    el.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
  }

  el.addEventListener('mousemove', (e) => {
    pendingEvent = e;
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(applyTilt);
    }
  });
  el.addEventListener('mouseleave', () => {
    pendingEvent = null;
    el.style.transform = '';
  });
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.module-card').forEach(attachTilt);
}

// ============================================
// BUSCADOR GLOBAL
// ============================================
function normalizar(str) {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

// Monta o indice de busca a partir de cada card de conteudo.
// - Paginas ja abertas: le o DOM (o resultado leva ate o card).
// - Outras paginas (ex.: modulos/modulo-01.html): baixa o HTML e indexa;
//   o resultado abre aquela pagina (campo `href`).
const searchIndex = [];
const RAIZ = document.body.dataset.raiz || '';
const MODULO_ATUAL = document.body.dataset.modulo || '';
const PAGINA_ATUAL = MODULO_ATUAL
  ? MODULOS.find(m => m.num === MODULO_ATUAL).pagina
  : 'index.html';

function indexarSecoes(raizDoc, pagina) {
  raizDoc.querySelectorAll('main .section').forEach(section => {
    const moduleTitleEl = section.querySelector('.section-header h2');
    const moduleTitle = moduleTitleEl ? moduleTitleEl.textContent.trim() : '';

    section.querySelectorAll('.card').forEach(card => {
      const titleEl = card.querySelector('h3');
      const title = titleEl ? titleEl.textContent.trim() : moduleTitle;
      // Remove o texto do titulo do corpo para nao duplicar no snippet
      const fullText = card.textContent.replace(title, '').replace(/\s+/g, ' ').trim();

      searchIndex.push({
        element: pagina ? null : card,
        href: pagina ? pagina + '#' + section.id : null,
        title: title,
        moduleTitle: moduleTitle,
        text: fullText,
        normTitle: normalizar(title),
        normModule: normalizar(moduleTitle),
        normText: normalizar(fullText)
      });
    });
  });
}

indexarSecoes(document, null);

async function indexarOutrasPaginas() {
  const paginas = new Set(['index.html', ...MODULOS.filter(m => m.pagina).map(m => m.pagina)]);
  paginas.delete(PAGINA_ATUAL);
  for (const pagina of paginas) {
    try {
      const resposta = await fetch(RAIZ + pagina);
      if (!resposta.ok) continue;
      const doc = new DOMParser().parseFromString(await resposta.text(), 'text/html');
      indexarSecoes(doc, pagina);
    } catch (erro) {
      // Sem servidor (abrindo o arquivo direto, file://) o fetch falha: a busca
      // continua funcionando so para a pagina atual.
    }
  }
}
indexarOutrasPaginas();

function highlightMatch(text, query) {
  if (!query) return text;
  const normText = normalizar(text);
  const idx = normText.indexOf(query);
  if (idx === -1) return text;
  return text.slice(0, idx) + '<mark>' + text.slice(idx, idx + query.length) + '</mark>' + text.slice(idx + query.length);
}

function snippetAround(text, query, radius) {
  const normText = normalizar(text);
  const idx = normText.indexOf(query);
  if (idx === -1) return text.slice(0, radius * 2);
  const start = Math.max(0, idx - radius);
  const end = Math.min(text.length, idx + query.length + radius);
  let snippet = text.slice(start, end);
  if (start > 0) snippet = '...' + snippet;
  if (end < text.length) snippet = snippet + '...';
  return highlightMatch(snippet, query);
}

const searchOverlay = document.getElementById('searchOverlay');
const searchInput = document.getElementById('searchInput');
const searchResultsEl = document.getElementById('searchResults');
const searchTrigger = document.getElementById('searchTrigger');
let selectedResultIndex = -1;
let elementoFocadoAntesDoModal = null;

function getFocusableInModal() {
  return Array.from(document.querySelectorAll('.search-modal button, .search-modal input, .search-modal [tabindex]'))
    .filter(el => el.offsetParent !== null);
}

function openSearch() {
  elementoFocadoAntesDoModal = document.activeElement;
  searchOverlay.classList.add('open');
  searchInput.value = '';
  searchInput.focus();
  renderSearchResults('');
}

function closeSearch() {
  searchOverlay.classList.remove('open');
  if (elementoFocadoAntesDoModal && typeof elementoFocadoAntesDoModal.focus === 'function') {
    elementoFocadoAntesDoModal.focus();
  }
}

// Focus trap: mantem o foco dentro do modal enquanto ele estiver aberto
searchOverlay.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab' || !searchOverlay.classList.contains('open')) return;
  const focusable = getFocusableInModal();
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

function renderSearchResults(rawQuery) {
  const query = normalizar(rawQuery.trim());
  selectedResultIndex = -1;

  if (!query) {
    searchResultsEl.innerHTML = '<div class="search-empty">Digite para buscar em todos os 17 módulos — títulos, comandos e conceitos.</div>';
    return;
  }

  const matches = searchIndex
    .map(item => {
      let score = 0;
      if (item.normTitle.includes(query)) score += 3;
      if (item.normModule.includes(query)) score += 2;
      if (item.normText.includes(query)) score += 1;
      return { item, score };
    })
    .filter(m => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  if (matches.length === 0) {
    searchResultsEl.innerHTML = '<div class="search-empty">Nenhum resultado para "' + rawQuery.replace(/</g, '&lt;') + '".</div>';
    return;
  }

  searchResultsEl.innerHTML = matches.map((m, i) => {
    const item = m.item;
    const titleHtml = highlightMatch(item.title, query);
    const snippetHtml = snippetAround(item.text, query, 60);
    return `<button type="button" class="search-result" data-index="${i}">
      <div class="search-result-meta">${item.moduleTitle}</div>
      <div class="search-result-title">${titleHtml}</div>
      <div class="search-result-snippet">${snippetHtml}</div>
    </button>`;
  }).join('');

  window.__currentSearchMatches = matches;

  searchResultsEl.querySelectorAll('.search-result').forEach(el => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.getAttribute('data-index'), 10);
      jumpToResult(idx);
    });
  });
}

function jumpToResult(idx) {
  const matches = window.__currentSearchMatches;
  if (!matches || !matches[idx]) return;
  const item = matches[idx].item;
  if (item.href) {
    closeSearch();
    window.location.href = RAIZ + item.href;
    return;
  }
  const target = item.element;
  closeSearch();
  setTimeout(() => {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.classList.add('jump-flash');
    setTimeout(() => target.classList.remove('jump-flash'), 1500);
  }, 100);
}

function updateSelectedResult() {
  const items = searchResultsEl.querySelectorAll('.search-result');
  items.forEach((el, i) => el.classList.toggle('selected', i === selectedResultIndex));
  if (items[selectedResultIndex]) {
    items[selectedResultIndex].scrollIntoView({ block: 'nearest' });
  }
}

searchTrigger.addEventListener('click', openSearch);
searchOverlay.addEventListener('click', (e) => {
  if (e.target === searchOverlay) closeSearch();
});

searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));

searchInput.addEventListener('keydown', (e) => {
  const items = searchResultsEl.querySelectorAll('.search-result');
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    selectedResultIndex = Math.min(selectedResultIndex + 1, items.length - 1);
    updateSelectedResult();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    selectedResultIndex = Math.max(selectedResultIndex - 1, 0);
    updateSelectedResult();
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const idx = selectedResultIndex >= 0 ? selectedResultIndex : 0;
    jumpToResult(idx);
  } else if (e.key === 'Escape') {
    closeSearch();
  }
});

document.addEventListener('keydown', (e) => {
  const isTypingField = ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName);
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openSearch();
  } else if (e.key === '/' && !isTypingField) {
    e.preventDefault();
    openSearch();
  } else if (e.key === 'Escape' && searchOverlay.classList.contains('open')) {
    closeSearch();
  }
});

// ============================================
// SISTEMA DE QUIZ POR MODULO
// ============================================
const QUIZ_APROVACAO_MINIMA = 0.7; // 70% de acertos para aprovar o checkpoint


const quizAnswers = {};

function renderQuiz(mod) {
  const container = document.querySelector(`.quiz-container[data-quiz-mod="${mod}"]`);
  if (!container || !quizData[mod]) return;

  const questions = quizData[mod];
  quizAnswers[mod] = quizAnswers[mod] || new Array(questions.length).fill(null);

  container.innerHTML = questions.map((item, qi) => `
    <div class="quiz-question" data-qi="${qi}" role="radiogroup" aria-label="${(qi + 1) + '. ' + item.q}">
      <div class="quiz-question-text">${qi + 1}. ${item.q}</div>
      <div class="quiz-options">
        ${item.options.map((opt, oi) => `
          <button type="button" class="quiz-option" data-oi="${oi}" role="radio" aria-checked="false">
            <span class="quiz-option-marker"></span>
            <span>${opt}</span>
          </button>
        `).join('')}
      </div>
      <div class="quiz-explain" aria-live="polite"></div>
    </div>
  `).join('') + `
    <button type="button" class="quiz-submit-btn" data-mod="${mod}">Verificar respostas</button>
    <div class="quiz-result" aria-live="polite"></div>
  `;

  container.querySelectorAll('.quiz-question').forEach(qEl => {
    const qi = parseInt(qEl.getAttribute('data-qi'), 10);
    const respostaSalva = quizAnswers[mod][qi];
    qEl.querySelectorAll('.quiz-option').forEach(optEl => {
      const oi = parseInt(optEl.getAttribute('data-oi'), 10);
      if (respostaSalva === oi) {
        optEl.classList.add('selected');
        optEl.setAttribute('aria-checked', 'true');
      }
      optEl.addEventListener('click', () => {
        if (optEl.classList.contains('disabled')) return;
        qEl.querySelectorAll('.quiz-option').forEach(o => { o.classList.remove('selected'); o.setAttribute('aria-checked', 'false'); });
        optEl.classList.add('selected');
        optEl.setAttribute('aria-checked', 'true');
        quizAnswers[mod][qi] = parseInt(optEl.getAttribute('data-oi'), 10);
        salvarProgresso();
      });
    });
  });

  container.querySelector('.quiz-submit-btn').addEventListener('click', () => corrigirQuiz(mod));
}

function corrigirQuiz(mod) {
  const container = document.querySelector(`.quiz-container[data-quiz-mod="${mod}"]`);
  const questions = quizData[mod];
  const respostas = quizAnswers[mod];
  let acertos = 0;

  container.querySelectorAll('.quiz-question').forEach(qEl => {
    const qi = parseInt(qEl.getAttribute('data-qi'), 10);
    const item = questions[qi];
    const resposta = respostas[qi];
    if (resposta === item.correct) acertos++;

    qEl.querySelectorAll('.quiz-option').forEach(optEl => {
      const oi = parseInt(optEl.getAttribute('data-oi'), 10);
      optEl.classList.add('disabled');
      if (oi === item.correct) optEl.classList.add('correct');
      else if (oi === resposta) optEl.classList.add('wrong');
    });

    const explainEl = qEl.querySelector('.quiz-explain');
    explainEl.textContent = item.explain;
    explainEl.classList.add('shown');
  });

  const total = questions.length;
  const passou = acertos / total >= QUIZ_APROVACAO_MINIMA;
  const resultEl = container.querySelector('.quiz-result');
  resultEl.classList.add('shown', passou ? 'pass' : 'fail');
  resultEl.innerHTML = `<span>${acertos}/${total} respostas corretas — ${passou ? 'Acesso liberado ✓' : 'Tente novamente (mínimo ' + Math.round(QUIZ_APROVACAO_MINIMA * 100) + '%)'}</span>` +
    (!passou ? '<button type="button" class="quiz-retry-btn">Refazer quiz</button>' : '');

  container.querySelector('.quiz-submit-btn').disabled = true;

  const retryBtn = resultEl.querySelector('.quiz-retry-btn');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      quizAnswers[mod] = new Array(total).fill(null);
      renderQuiz(mod);
      salvarProgresso();
    });
  }

  if (passou) {
    setModuloConcluido(mod, true);
  } else {
    salvarProgresso();
  }
}

// ============================================
// INICIALIZACAO: carrega progresso salvo e so entao renderiza os quizzes
// ============================================
const dadosSalvos = carregarProgressoSalvo();
Object.assign(quizAnswers, dadosSalvos.quiz);

document.querySelectorAll('.quiz-container').forEach(container => {
  const mod = container.getAttribute('data-quiz-mod');
  renderQuiz(mod);
});

Object.keys(dadosSalvos.progresso).forEach(mod => {
  if (dadosSalvos.progresso[mod]) {
    setModuloConcluido(mod, true, true);
  }
});

atualizarProgressoGeral();
// Evita disparar a animacao de rank e o banner de celebracao so por carregar a pagina
atualizarNivelDeAcesso(Object.values(progressoModulos).filter(Boolean).length / TOTAL_MODULOS, true);
