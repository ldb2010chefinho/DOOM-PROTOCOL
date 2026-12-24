import { useEffect } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { MODULOS } from '../data/modulos';
import { obterConteudo } from '../lib/conteudo';
import { lugar } from '../lib/ordem';
import { useProgresso } from '../hooks/useProgresso';
import ConteudoHtml from '../components/ConteudoHtml';
import Quiz from '../components/Quiz';
import Pager from '../components/Pager';
import { IconeCheck } from '../components/Icones';
import { abrirMaquina } from '../components/Maquina';

export default function ModuloPage() {
  const { num } = useParams();
  const location = useLocation();
  const { progresso, aprovados, alternarModulo } = useProgresso();
  const modulo = MODULOS.find((m) => m.num === num);

  useEffect(() => {
    if (!modulo) return;
    document.title = `${modulo.tituloCompleto} | DOOM PROTOCOL`;
    return () => { document.title = 'DOOM PROTOCOL | Instituto de Cibersegurança de Latvéria'; };
  }, [modulo]);

  if (!modulo) return <Navigate to="/" replace />;

  const feito = !!progresso[modulo.num];
  const { trilha, posicao } = lugar(modulo.num);
  const card = (location.state as { card?: number } | null)?.card;

  return (
    <>
      <section className="section" id={`mod${modulo.num}`}>
        <p className="licao-onde"><Link to="/trilhas" state={{ trilha: trilha.id }}>{trilha.nome}</Link>: módulo {posicao} de {trilha.modulos.length}</p>
        <div className="section-header">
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

        {/* key: ao trocar de módulo o conteúdo é remontado do zero */}
        <ConteudoHtml
          key={modulo.num}
          html={obterConteudo('mod' + modulo.num)}
          destacarCard={card}
          chaveNavegacao={location.key}
        />
        <Quiz key={'quiz' + modulo.num} mod={modulo.num} />
      </section>
      <Pager num={modulo.num} />
    </>
  );
}
