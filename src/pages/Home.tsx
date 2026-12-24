import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { lerDiario, tarefasDoDia } from '../lib/diario';
import { feito, lugar, modulo, ORDEM, passosDe, proximoPasso } from '../lib/ordem';
import { estadoAtual } from '../lib/recompensas';
import { lerPremios } from '../lib/premios';
import { useProgresso } from '../hooks/useProgresso';
import { CenaDoom, DoomChamada, DoomMagia, Guardiao } from '../components/Arte';
import { Bau } from '../components/Recompensa';
import Mapa, { A, L, postos } from '../components/Mapa';
import { IconeChama, IconeFranco } from '../components/Icones';

/** A cada visita a tela muda um pouco: robô, castelo enfeitiçado ou o Doom aparecendo. A primeira é a mais calma. */
function proximaCena() {
  try {
    const n = Number(sessionStorage.getItem('doomProtocol.cena') ?? 0);
    sessionStorage.setItem('doomProtocol.cena', String(n + 1));
    return n % 3;
  } catch {
    return 0;
  }
}

// Desenho dos marcos feitos e da prova
const TRACOS = {
  feito: 'M5 12.5l4.5 4.5L19 7.5',
  prova: 'M12 3l8 3v6c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5',
};
// O mapa de Latvéria com o módulo da vez: a estrada sobe até o castelo. O resto do curso fica em Trilhas
export default function Home() {
  const { aprovados, licoes } = useProgresso();
  const [diario] = useState(lerDiario);
  const atual = useRef<HTMLAnchorElement>(null);
  const [cena] = useState(proximaCena);
  const [chamou, setChamou] = useState(cena === 2);
  // o Doom chamado pelo toque no robô vai embora sozinho
  useEffect(() => {
    if (!chamou) return;
    const t = setTimeout(() => setChamou(false), 4000);
    return () => clearTimeout(t);
  }, [chamou]);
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
  const pontos = postos(passos.length);
  const vez = passos.findIndex((p) => p.id === proximo?.id);
  // o guardião fica do outro lado da estrada, na altura do marco da vez
  const guarda = vez < 0 ? null : pontos[vez];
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
          <Mapa pontos={pontos} />
          {cena === 1 && <div className="feitico-castelo" aria-hidden="true"><i className="orbe" /><i className="orbe" /><i className="orbe" /></div>}
          <ol>
            {passos.map((p, i) => {
              const pronto = feito(p, aprovados, licoes);
              const agora = i === vez;
              const [x, y] = pontos[i];
              return (
                <li key={p.id} style={{ left: `${(x / L) * 100}%`, top: `${(y / A) * 100}%` }}>
                  <Link ref={agora ? atual : undefined} to={p.rota} title={p.titulo} className={'no' + (pronto ? ' feita' : agora ? ' atual' : '') + (p.licao ? '' : ' portao') + (x > L / 2 ? ' esquerda' : '')} aria-current={agora ? 'step' : undefined}>
                    <span className="no-botao">
                      {pronto || !p.licao
                        ? <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d={pronto ? TRACOS.feito : TRACOS.prova} /></svg>
                        : <b aria-hidden="true">{i + 1}</b>}
                    </span>
                    <span className={agora ? 'no-nome' : 'no-nome sr-only'}>{p.titulo}</span>
                    <span className="sr-only">{pronto ? ' (feita)' : agora ? ' (atual)' : ''}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
          {chamou && <div className="aparicao"><DoomMagia /></div>}
          {guarda && (
            <div className="mapa-guarda" style={{ left: `${guarda[0] < L / 2 ? 90 : 10}%`, top: `${(Math.max(guarda[1], 260) / A) * 100}%` }}>
              <button type="button" className="mapa-chamar" onClick={() => setChamou((c) => !c)} aria-pressed={chamou} aria-label="Chamar o Doom">
                <Guardiao tipo="automato" />
              </button>
            </div>
          )}
        </div>
        <Link className="inicio-trilhas" to="/trilhas">Ver outros módulos</Link>
      </section>

      <aside className="inicio-doom">{cena ? <DoomMagia /> : <CenaDoom />}</aside>
    </div>
  );
}
