import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { lerDiario, tarefasDoDia } from '../lib/diario';
import { feito, lugar, modulo, ORDEM, passosDe, proximoPasso } from '../lib/ordem';
import { estadoAtual } from '../lib/recompensas';
import { lerPremios } from '../lib/premios';
import { useProgresso } from '../hooks/useProgresso';
import { CenaDoom, DoomChamada, Guardiao } from '../components/Arte';
import { Bau } from '../components/Recompensa';
import { IconeChama, IconeFranco } from '../components/Icones';

// Desenho do botão de cada passo
const TRACOS = {
  feito: 'M5 12.5l4.5 4.5L19 7.5',
  licao: 'M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zm0 0V19',
  prova: 'M12 3l8 3v6c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5',
};
// quanto cada passo sai do centro: é o que faz a curva do caminho
const CURVA = [0, -52, -76, -52, 0, 52, 76, 52];

// Só o caminho do módulo da vez; o resto do curso fica em Trilhas
export default function Home() {
  const { aprovados, licoes } = useProgresso();
  const [diario] = useState(lerDiario);
  const atual = useRef<HTMLAnchorElement>(null);
  useEffect(() => { document.title = 'DOOM PROTOCOL'; }, []);
  // no meio do módulo, já abre com o passo atual à vista
  useEffect(() => {
    const t = setTimeout(() => {
      const r = atual.current?.getBoundingClientRect();
      if (r && r.bottom > window.innerHeight - 90) atual.current!.scrollIntoView({ block: 'center' });
    }, 30);
    return () => clearTimeout(t);
  }, []);

  const { francos } = estadoAtual(aprovados, licoes);
  const comecou = [licoes, aprovados].some((r) => Object.values(r).some(Boolean));
  const proximo = proximoPasso(aprovados, licoes);
  const mod = proximo?.mod ?? ORDEM[ORDEM.length - 1];
  const passos = passosDe(mod);
  const { trilha, posicao } = lugar(mod);
  const tarefas = tarefasDoDia(diario).filter((t) => t.feita).length;

  return (
    <div className="inicio">
      <div className="inicio-topo">
        <Link to="/perfil" className={'inicio-num hoje-seq' + (diario.ofensiva ? '' : ' apagado')}>
          <IconeChama /><span aria-hidden="true">{diario.ofensiva}</span>
          <span className="sr-only">Sequência: {diario.ofensiva} {diario.ofensiva === 1 ? 'dia' : 'dias'}</span>
        </Link>
        {francos > 0 && (
          <Link to="/perfil" className="inicio-num hoje-francos">
            <IconeFranco /><span aria-hidden="true">{francos}</span><span className="sr-only">{francos} francos latverianos</span>
          </Link>
        )}
        {comecou && (
          <Link to="/missao" className="inicio-missao">
            <Bau aberto={'bau:' + diario.dia in lerPremios()} />
            <span>Missão</span><strong>{tarefas}/3</strong>
          </Link>
        )}
      </div>

      <section className="inicio-caminho">
        <Link className="faixa" to={`/modulo/${mod}`}>
          <DoomChamada />
          <div>
            <small>{proximo ? `${trilha.nome}, módulo ${posicao}` : 'Todas as provas concluídas'}</small>
            <h1>{modulo(mod).curto}</h1>
          </div>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 6h14M5 12h14M5 18h9" /></svg>
          <span className="sr-only">Ler o módulo completo</span>
        </Link>

        <div className="curva">
          <ol>
            {passos.map((p, i) => {
              const pronto = feito(p, aprovados, licoes);
              const agora = p.id === proximo?.id;
              return (
                <li key={p.id} style={{ transform: `translateX(${CURVA[i % CURVA.length]}px)` }}>
                  <Link ref={agora ? atual : undefined} to={p.rota} title={p.titulo} className={'no' + (pronto ? ' feita' : agora ? ' atual' : '')} aria-current={agora ? 'step' : undefined}>
                    <span className="no-botao">
                      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={pronto ? TRACOS.feito : p.licao ? TRACOS.licao : TRACOS.prova} /></svg>
                    </span>
                    <span className={agora ? 'no-nome' : 'no-nome sr-only'}>{p.titulo}</span>
                    <span className="sr-only">{pronto ? ' (feita)' : agora ? ' (atual)' : ''}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
          {passos.length > 3 && <Guardiao tipo="automato" />}
        </div>
        <Link className="inicio-trilhas" to="/trilhas">Ver outros módulos</Link>
      </section>

      <aside className="inicio-doom"><CenaDoom /></aside>
    </div>
  );
}
