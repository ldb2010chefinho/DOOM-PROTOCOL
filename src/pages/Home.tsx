import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MODULOS, RESUMO, TOTAL_MODULOS } from '../data/modulos';
import { obterConteudo } from '../lib/conteudo';
import { ativarReveal } from '../lib/reveal';
import { useProgresso } from '../hooks/useProgresso';
import { CenaDoom } from '../components/Arte';
import { IconeCheck } from '../components/Icones';
import ConteudoHtml from '../components/ConteudoHtml';
import MissaoDiaria from '../components/MissaoDiaria';

// Card de módulo do índice
function CartaoModulo({ num, titulo, nivel, classe }: { num: string; titulo: string; nivel: string; classe: string }) {
  const { progresso, alternarModulo } = useProgresso();
  const feito = !!progresso[num];
  return (
    <Link className="module-card" to={`/modulo/${num}`}>
      <span className="module-card-num">{num}</span>
      <button
        className={'module-card-check' + (feito ? ' done' : '')}
        aria-label={`Marcar Módulo ${num} como lido`}
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); alternarModulo(num); }}
      >
        {feito ? <IconeCheck /> : null}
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
        <div className="hero-text">
          <p className="hero-kicker">Reino de Latvéria · Instituto de Treinamento · Acesso restrito</p>
          <h1>DOOM PROTOCOL</h1>
          <div className="hero-rule" aria-hidden="true"><i /><span /></div>
          <p className="hero-sub">Do zero ao profissional: teoria, código e projetos</p>
          <p className="hero-desc">
            Instituto de treinamento de cibersegurança do Reino de Latvéria. Acesso concedido apenas a súditos
            qualificados. {TOTAL_MODULOS} protocolos que vão dos fundamentos de rede às operações de Red Team avançado.
          </p>
          <div className="hero-actions">
            <Link className="btn-primary" to="/modulo/01">Começar pelo Módulo 01</Link>
            <Link className="btn-quiet" to="/" state={{ rolarPara: 'modulos' }}>Ver os {TOTAL_MODULOS} protocolos</Link>
          </div>
          <p className="hero-facts">{TOTAL_MODULOS} módulos · teoria e prática · 15 projetos</p>
        </div>
        <div className="hero-visual">
          <CenaDoom />
        </div>
        <div className="hero-foot">
          <blockquote className="hero-quote">
            “Conhecimento sem ética é apenas poder sem propósito.”<cite>— Doom</cite>
          </blockquote>
          <div className="alert">
            <strong>Aviso legal:</strong> todo o conteúdo deste protocolo é destinado a ambientes autorizados,
            laboratórios próprios e plataformas de prática (CTFs, labs de pentest). Testar sistemas sem autorização
            explícita é crime (art. 154-A do Código Penal, criado pela Lei 12.737/2012 e agravado pela Lei 14.155/2021).
          </div>
        </div>
      </section>

      <MissaoDiaria />

      <section className="section" id="modulos">
        <div className="section-header">
          <h2>Índice Geral de Protocolos</h2>
          <span className="section-tag">{TOTAL_MODULOS} protocolos</span>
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
