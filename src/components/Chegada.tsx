// A tela de chegada: apresentação na primeira vez e, depois, um resumo curto uma vez por dia
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DoomChamada } from './Arte';
import { pintura } from './Mapa';

const CHAVE = 'doomProtocol.chegada.v1'; // guarda o último dia em que a chegada apareceu

const APRESENTACAO = [
  { cena: 0, titulo: 'Latvéria precisa de você', texto: ['Sou Doom. Há invasores de olho nas nossas redes, e você vai aprender a defendê-las.'] },
  { cena: 21, titulo: 'O que você vai conquistar', texto: ['24 módulos, do computador à carreira.', 'Uma máquina Linux para treinar sem risco.', 'Francos, selos e cargos: de Súdito a Conselheiro do trono.'] },
  { cena: 23, titulo: 'Um pouco por dia', texto: ['Faça uma lição curta. Três perguntas por dia abrem o baú do castelo.'] },
];

export type Resumo = { dia: string; comecou: boolean; ofensiva: number; proximo?: { titulo: string; rota: string }; selo?: { nome: string; como: string } };

function visto() {
  try { return localStorage.getItem(CHAVE); } catch { return 'sem armazenamento'; }
}

export default function Chegada({ dia, comecou, ofensiva, proximo, selo }: Resumo) {
  // decide uma vez, ao abrir
  const [modo] = useState(() => (visto() === null && !comecou ? 'apresentacao' : visto() === dia || visto() === 'sem armazenamento' ? null : 'dia'));
  const [passo, setPasso] = useState(0);
  const caixa = useRef<HTMLDialogElement>(null);
  const ir = useNavigate();
  useEffect(() => {
    if (modo && !caixa.current?.open) caixa.current?.showModal();
  }, [modo]);
  if (!modo) return null;

  const marcar = () => {
    try { localStorage.setItem(CHAVE, dia); } catch { /* sem armazenamento */ }
  };
  const fechar = () => caixa.current?.close();
  const tela = APRESENTACAO[passo];
  const ultima = passo === APRESENTACAO.length - 1;

  return (
    <dialog ref={caixa} className="chegada" aria-labelledby="chegada-titulo" onClose={marcar}>
      <img src={pintura(modo === 'dia' ? 3 : tela.cena)} alt="" style={{ objectPosition: modo === 'apresentacao' && passo === 2 ? '79% 62%' : '78% 72%' }} />
      <div className="chegada-corpo">
        <DoomChamada />
        {modo === 'apresentacao' ? (
          <>
            <h2 id="chegada-titulo">{tela.titulo}</h2>
            {tela.texto.map((t) => <p key={t}>{t}</p>)}
            <div className="chegada-pontos" role="img" aria-label={`Passo ${passo + 1} de ${APRESENTACAO.length}`}>
              {APRESENTACAO.map((a, i) => <i key={a.titulo} className={i === passo ? 'agora' : ''} />)}
            </div>
            <button type="button" className="chegada-ir" onClick={() => (ultima ? fechar() : setPasso(passo + 1))}>{ultima ? 'Começar' : 'Próximo'}</button>
            {!ultima && <button type="button" className="chegada-pular" onClick={fechar}>Pular</button>}
          </>
        ) : (
          <>
            <h2 id="chegada-titulo">Latvéria esperava por você</h2>
            <dl>
              <div><dt>Sequência</dt><dd>{ofensiva} {ofensiva === 1 ? 'dia' : 'dias'}</dd></div>
              {proximo && <div><dt>Próximo passo</dt><dd>{proximo.titulo}</dd></div>}
              {selo && <div><dt>Próximo selo: {selo.nome}</dt><dd>{selo.como}</dd></div>}
            </dl>
            {proximo && <button type="button" className="chegada-ir" onClick={() => { fechar(); ir(proximo.rota); }}>Continuar</button>}
            <button type="button" className="chegada-pular" onClick={fechar}>Ver o mapa</button>
          </>
        )}
      </div>
    </dialog>
  );
}
