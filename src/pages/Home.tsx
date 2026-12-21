import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MODULOS, RESUMO } from '../data/modulos';
import { obterConteudo } from '../lib/conteudo';
import { ativarReveal } from '../lib/reveal';
import { useProgresso } from '../hooks/useProgresso';
import { Emblema } from '../components/Mascara';
import ConteudoHtml from '../components/ConteudoHtml';

const LINHAS_BOOT = [
  'Conectando ao Instituto de Treinamento de Latvéria ...',
  'Verificando credenciais de súdito ... <span class="ok">OK</span>',
  'Carregando 17 protocolos do reino ... <span class="ok">OK</span>',
  'Por ordem de Doom: acesso concedido.',
];

// Linhas de "boot" que aparecem uma a uma no hero
function Boot() {
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    el.innerHTML = '';
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers: number[] = [];

    LINHAS_BOOT.forEach((linha, i) => {
      const mostrar = () => {
        const div = document.createElement('div');
        div.className = 'boot-line';
        div.innerHTML = linha; // texto fixo definido acima (não vem do usuário)
        el.appendChild(div);
        requestAnimationFrame(() => requestAnimationFrame(() => div.classList.add('shown')));
        if (i === LINHAS_BOOT.length - 1) {
          const cursor = document.createElement('span');
          cursor.className = 'boot-cursor';
          el.appendChild(cursor);
        }
      };
      if (reduzir) mostrar();
      else timers.push(window.setTimeout(mostrar, i * 480));
    });

    return () => timers.forEach(clearTimeout);
  }, []);

  return <div className="boot-sequence" ref={raiz} aria-live="polite" />;
}

// Card de módulo com brilho/inclinação que seguem o mouse
function CartaoModulo({ num, titulo, nivel, classe }: { num: string; titulo: string; nivel: string; classe: string }) {
  const { progresso, alternarModulo } = useProgresso();
  const feito = !!progresso[num];
  const quadro = useRef<number | null>(null);

  function aoMover(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!window.matchMedia('(hover: hover)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const { clientX, clientY } = e;
    if (quadro.current !== null) return;
    quadro.current = requestAnimationFrame(() => {
      quadro.current = null;
      const r = el.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      el.style.setProperty('--mx', (x / r.width) * 100 + '%');
      el.style.setProperty('--my', (y / r.height) * 100 + '%');
      const rx = (y / r.height - 0.5) * -6;
      const ry = (x / r.width - 0.5) * 6;
      el.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });
  }

  return (
    <Link
      className="module-card"
      to={`/modulo/${num}`}
      onMouseMove={aoMover}
      onMouseLeave={(e) => { e.currentTarget.style.transform = ''; }}
    >
      <span className="module-card-num">{num}</span>
      <button
        className={'module-card-check' + (feito ? ' done' : '')}
        aria-label={`Marcar Módulo ${num} como concluído`}
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); alternarModulo(num); }}
      >
        {feito ? '✓' : ''}
      </button>
      <span className="module-card-title">{titulo}</span>
      <span className={`section-tag ${classe}`.trim()}>{nivel}</span>
    </Link>
  );
}

export default function Home() {
  const location = useLocation();
  const grade = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'DOOM PROTOCOL | Instituto de Cibersegurança de Latvéria';
  }, []);

  // animação de entrada dos cards do índice
  useEffect(() => (grade.current ? ativarReveal(grade.current, '.module-card') : undefined), []);

  // Vindo do menu ou da busca: rola até a seção pedida
  const state = location.state as { rolarPara?: string; card?: number } | null;
  useEffect(() => {
    if (!state?.rolarPara) return;
    const t = setTimeout(() => document.getElementById(state.rolarPara!)?.scrollIntoView({ behavior: 'smooth' }), 80);
    return () => clearTimeout(t);
  }, [state?.rolarPara, location.key]);

  return (
    <>
      <section className="hero" id="inicio">
        <Emblema className="hero-emblem" />
        <p className="hero-kicker">Reino de Latvéria · Instituto de Treinamento · Acesso restrito</p>
        <h1>DOOM PROTOCOL</h1>
        <div className="hero-rule" aria-hidden="true"><span /><i /><span /></div>
        <p className="hero-sub">Do Zero ao Profissional | Teoria + Código + Projetos</p>
        <p className="hero-desc">
          Instituto de treinamento de cibersegurança do Reino de Latvéria. Acesso concedido apenas a súditos
          qualificados. 17 protocolos que vão dos fundamentos de rede às operações de Red Team avançado.
        </p>
        <blockquote className="hero-quote">
          “Conhecimento sem ética é apenas poder sem propósito.”<cite>— Doom</cite>
        </blockquote>
        <div className="hero-badges">
          <span className="badge gold">◈ 17 Módulos</span>
          <span className="badge">⚡ Teoria + Prática</span>
          <span className="badge">🛡️ 15 Projetos</span>
          <span className="badge gold">◈ Certificações</span>
        </div>
        <Boot />
        <div className="alert" style={{ maxWidth: 700, margin: '32px auto 0', textAlign: 'left' }}>
          <strong>Aviso legal:</strong> todo o conteúdo deste protocolo é destinado a ambientes autorizados,
          laboratórios próprios e plataformas de prática (CTFs, labs de pentest). Testar sistemas sem autorização
          explícita é crime previsto na Lei 12.737/2012 e no Marco Civil da Internet.
        </div>
      </section>

      <section className="section" id="modulos">
        <div className="section-header">
          <h2>Índice Geral de Protocolos</h2>
          <span className="section-tag">Classificado</span>
        </div>
        <div className="module-grid" ref={grade}>
          {MODULOS.map((m) => (
            <CartaoModulo key={m.num} num={m.num} titulo={m.titulo} nivel={m.nivel} classe={m.classe} />
          ))}
        </div>
      </section>

      <section className="section" id="resumo">
        <div className="section-header">
          <h2>{RESUMO.titulo}</h2>
          <span className="section-tag gold">{RESUMO.tag}</span>
        </div>
        <ConteudoHtml
          html={obterConteudo('resumo')}
          destacarCard={state?.rolarPara === 'resumo' ? state.card : undefined}
          chaveNavegacao={location.key}
        />
      </section>
    </>
  );
}
