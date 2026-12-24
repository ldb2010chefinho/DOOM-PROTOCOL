import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { lerDiario, tarefasDoDia } from '../lib/diario';
import { feito, lugar, modulo, ORDEM, passosDe, proximoPasso } from '../lib/ordem';
import { estadoAtual, SELOS, temSelo } from '../lib/recompensas';
import Chegada from '../components/Chegada';
import { lerPremios } from '../lib/premios';
import { useProgresso } from '../hooks/useProgresso';
import { DoomChamada, Guardiao } from '../components/Arte';
import { Bau } from '../components/Recompensa';
import Mapa, { A, L, LA, LL, LUGARES, postos, postosLargos } from '../components/Mapa';
import { useLargo } from '../lib/partes';
import { fala } from '../lib/falas';
import { IconeChama, IconeFranco } from '../components/Icones';

/** A cada visita a tela muda um pouco: robô, castelo enfeitiçado ou o Doom fazendo magia na janela. A primeira é a mais calma. */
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
  // a prova é uma audiência com o Doom: uma coroa, não um combate
  prova: 'M5 19h14M5 15L4 7l5 4 3-6 3 6 5-4-1 8z',
};
// O mapa de Latvéria com o módulo da vez: a estrada sobe até o castelo. O resto do curso fica em Trilhas
export default function Home() {
  const { aprovados, licoes } = useProgresso();
  const [diario] = useState(lerDiario);
  const atual = useRef<HTMLAnchorElement>(null);
  const [cena] = useState(proximaCena);
  const [chamou, setChamou] = useState(cena === 2);
  // a magia chamada pelo toque no robô passa sozinha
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
      if (r && r.bottom > window.innerHeight - 90) atual.current!.scrollIntoView({ block: 'nearest' });
    }, 30);
    return () => clearTimeout(t);
  }, []);

  const estado = estadoAtual(aprovados, licoes);
  const { francos } = estado;
  const comecou = [licoes, aprovados].some((r) => Object.values(r).some(Boolean));
  const proximo = proximoPasso(aprovados, licoes);
  const mod = proximo?.mod ?? ORDEM[ORDEM.length - 1];
  const passos = passosDe(mod);
  const largo = useLargo();
  const pontos = largo ? postosLargos(passos.length) : postos(passos.length);
  const [larg, alt] = largo ? [LL, LA] : [L, A];
  const vez = passos.findIndex((p) => p.id === proximo?.id);
  // o guardião fica do outro lado da estrada, na altura do marco da vez
  const guarda = vez < 0 ? null : pontos[vez];
  const { posicao } = lugar(mod);
  const estagio = Math.max(0, ORDEM.indexOf(mod)); // um cenário por módulo, na ordem das trilhas
  const tarefas = tarefasDoDia(diario).filter((t) => t.feita).length;

  return (
    <div className={largo ? 'inicio largo' : 'inicio'}>
      <Chegada dia={diario.dia} comecou={comecou} ofensiva={diario.ofensiva} proximo={proximo} selo={SELOS.find((s) => !temSelo(s, estado))} />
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
            <small>{proximo ? `Módulo ${posicao}: ${LUGARES[estagio]}` : 'Todas as provas concluídas'}</small>
            <h1>{modulo(mod).curto}</h1>
          </div>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 6h14M5 12h14M5 18h9" /></svg>
          <span className="sr-only">Ler o módulo completo</span>
        </Link>

        <div className="curva">
          <Mapa estagio={estagio} largo={largo} magia={chamou} />
          <p className="doom-fala"><span className="sr-only">Doom diz: </span>{fala(mod, Math.max(0, vez), vez >= 0 && !passos[vez].licao, !proximo)}</p>
          <ol>
            {passos.map((p, i) => {
              const pronto = feito(p, aprovados, licoes);
              const agora = i === vez;
              const [x, y] = pontos[i];
              const nome = p.licao ? p.titulo : 'Audiência com Doom';
              return (
                <li key={p.id} style={{ left: `${(x / larg) * 100}%`, top: `${(y / alt) * 100}%` }}>
                  <Link ref={agora ? atual : undefined} to={p.rota} title={nome} className={'no' + (pronto ? ' feita' : agora ? ' atual' : '') + (p.licao ? '' : ' portao') + ((agora && !largo && i + 1 < pontos.length && pontos[i + 1][0] > x && x > larg * 0.4 ? true : x > larg / 2) ? ' esquerda' : '')} aria-current={agora ? 'step' : undefined}>
                    <span className="no-botao">
                      {pronto || !p.licao
                        ? <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d={pronto ? TRACOS.feito : TRACOS.prova} /></svg>
                        : <b aria-hidden="true">{i + 1}</b>}
                    </span>
                    <span className={agora ? 'no-nome' : 'no-nome sr-only'}>{nome}</span>
                    <span className="sr-only">{pronto ? ' (feita)' : agora ? ' (atual)' : ''}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
          {guarda && (
            <div className="mapa-guarda" style={largo
              // no mapa largo há espaço: ele fica ao lado do marco, do lado sem placa
              ? { left: `${((guarda[0] + (guarda[0] > LL / 2 ? 78 : -78)) / LL) * 100}%`, top: `${((guarda[1] - 10) / LA) * 100}%` }
              : { left: `${guarda[0] < L / 2 ? 90 : 10}%`, top: `${(Math.max(guarda[1], 420) / A) * 100}%` }}>
              <button type="button" className="mapa-chamar" onClick={() => setChamou((c) => !c)} aria-pressed={chamou} aria-label="Chamar o Doom">
                <Guardiao tipo="automato" />
              </button>
            </div>
          )}
        </div>
        <Link className="inicio-trilhas" to="/trilhas">Ver outros módulos</Link>
      </section>
    </div>
  );
}
