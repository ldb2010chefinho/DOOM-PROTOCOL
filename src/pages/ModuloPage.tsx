import { useEffect, useMemo, useRef } from 'react';
import { Link, Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { MODULOS } from '../data/modulos';
import { obterConteudo } from '../lib/conteudo';
import { lugar } from '../lib/ordem';
import { partesDe, useCelular } from '../lib/partes';
import { useProgresso } from '../hooks/useProgresso';
import ConteudoHtml from '../components/ConteudoHtml';
import Quiz from '../components/Quiz';
import Pager from '../components/Pager';
import { IconeCheck } from '../components/Icones';
import { abrirMaquina } from '../components/Maquina';
import FaixaLugar from '../components/FaixaLugar';

export default function ModuloPage() {
  const { num } = useParams();
  const location = useLocation();
  const { progresso, aprovados, alternarModulo } = useProgresso();
  const modulo = MODULOS.find((m) => m.num === num);
  const celular = useCelular();
  const [busca, setBusca] = useSearchParams();
  const html = modulo ? obterConteudo('mod' + modulo.num) : '';
  const partes = useMemo(() => partesDe(html), [html]);
  const prova = useRef<HTMLDivElement>(null);
  const pedida = busca.get('parte'); // número da parte (a partir de 1) ou "prova"

  // no computador a página é inteira: "prova" só rola até ela
  useEffect(() => {
    if (celular || pedida !== 'prova') return;
    const t = setTimeout(() => prova.current?.scrollIntoView({ block: 'start' }), 60);
    return () => clearTimeout(t);
  }, [celular, pedida, num]);

  useEffect(() => {
    if (!modulo) return;
    document.title = `${modulo.tituloCompleto} | DOOM PROTOCOL`;
    return () => { document.title = 'DOOM PROTOCOL | Instituto de Cibersegurança de Latvéria'; };
  }, [modulo]);

  if (!modulo) return <Navigate to="/" replace />;

  const feito = !!progresso[modulo.num];
  const { trilha, posicao } = lugar(modulo.num);
  const card = (location.state as { card?: number } | null)?.card;

  const total = partes.length + 1; // a última é a prova
  let atual = pedida === 'prova' ? total - 1 : Math.min(Math.max(Number(pedida) || 1, 1), total) - 1;
  if (!pedida && card !== undefined) {
    // veio da busca: abre a parte que tem o cartão
    let soma = 0;
    atual = Math.max(partes.findIndex((p) => (soma += p.cards) > card), 0);
  }
  const naProva = atual === total - 1;
  const ir = (i: number) => setBusca({ parte: i === total - 1 ? 'prova' : String(i + 1) }, { replace: true });

  return (
    <>
      <section className="section estudo" id={`mod${modulo.num}`}>
        {(!celular || atual === 0) && <FaixaLugar mod={modulo.num} />}
        <p className="licao-onde"><Link to="/trilhas" state={{ trilha: trilha.id }}>{trilha.nome}</Link>: módulo {posicao} de {trilha.modulos.length}</p>
        <div className={'section-header' + (celular && atual > 0 ? ' compacto' : '')}>
          <h2>{modulo.tituloCompleto}</h2>
          <span className={`section-tag ${modulo.classe}`.trim()}>{modulo.nivel}</span>
          <span className="est-time">{modulo.tempo}</span>
          <button type="button" className="abrir-maquina" onClick={abrirMaquina}>Abrir máquina</button>
          <div className="section-progress">
            {aprovados[modulo.num] && <span className="selo-aprovado">◆ Aprovado no quiz</span>}
            <button
              className={'mark-complete-btn' + (feito ? ' done' : '')}
              onClick={() => alternarModulo(modulo.num)}
            >
              {feito ? <>Lido <IconeCheck /></> : 'Marcar como lido'}
            </button>
          </div>
        </div>

        {celular && (
          <label className="parte-atual">
            <span>Parte {atual + 1} de {total}</span>
            <select value={atual} onChange={(e) => ir(Number(e.target.value))}>
              {partes.map((p, i) => <option key={i} value={i}>{p.titulo}</option>)}
              <option value={total - 1}>Prova do módulo</option>
            </select>
            <span className="trilha-barra" aria-hidden="true"><i style={{ width: ((atual + 1) / total) * 100 + '%' }} /></span>
          </label>
        )}

        {/* key: ao trocar de módulo o conteúdo é remontado do zero */}
        <ConteudoHtml
          key={modulo.num}
          html={html}
          parte={celular ? atual : undefined}
          destacarCard={card}
          chaveNavegacao={location.key}
        />
        <div ref={prova} hidden={celular && !naProva}><Quiz key={'quiz' + modulo.num} mod={modulo.num} /></div>
      </section>
      {(!celular || naProva) && <Pager num={modulo.num} />}
      {celular && (
        <nav className="passador" aria-label="Partes do módulo">
          <button type="button" disabled={atual === 0} onClick={() => ir(atual - 1)}>Anterior</button>
          {naProva
            ? <Link className="btn-primary" to="/">Início</Link>
            : <button type="button" className="btn-primary" onClick={() => ir(atual + 1)}>{atual === total - 2 ? 'Fazer a prova' : 'Próxima'}</button>}
        </nav>
      )}
    </>
  );
}
