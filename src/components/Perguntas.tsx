import { useMemo, useState } from 'react';
import type { Pergunta } from '../data/quiz';
import { registrarResposta } from '../lib/revisao';

/** Uma pergunta por vez, com correção na hora e barra de progresso. */
export default function Perguntas({ perguntas, marcadas, responder, terminar }: {
  perguntas: Pergunta[];
  marcadas: (number | null)[];
  responder: (pergunta: number, opcao: number) => void;
  terminar: () => void;
}) {
  const primeiraSemResposta = perguntas.findIndex((_, i) => marcadas[i] == null);
  const [atual, setAtual] = useState(primeiraSemResposta === -1 ? perguntas.length - 1 : primeiraSemResposta);
  const ordens = useMemo(
    () => perguntas.map((p) => p.options.map((_, i) => ({ i, k: Math.random() })).sort((a, b) => a.k - b.k).map((x) => x.i)),
    [perguntas],
  );
  const p = perguntas[atual];
  const escolha = marcadas[atual] ?? null;
  const ultima = atual === perguntas.length - 1;

  return (
    <>
      <div className="quiz-barra" role="progressbar" aria-valuemin={0} aria-valuemax={perguntas.length} aria-valuenow={atual + (escolha === null ? 0 : 1)} aria-label="Perguntas respondidas">
        <i style={{ width: ((atual + (escolha === null ? 0 : 1)) / perguntas.length) * 100 + '%' }} />
      </div>
      <div className="quiz-question" role="radiogroup" aria-label={p.q}>
        <div className="quiz-question-text">{atual + 1} de {perguntas.length}: {p.q}</div>
        <div className="quiz-options">
          {ordens[atual].map((oi) => {
            let classe = 'quiz-option';
            if (escolha !== null) {
              classe += ' disabled';
              if (oi === p.correct) classe += ' correct';
              else if (oi === escolha) classe += ' wrong';
            }
            return (
              <button key={atual + '-' + oi} type="button" className={classe} role="radio" aria-checked={escolha === oi}
                onClick={() => { if (escolha === null) { registrarResposta(p, oi === p.correct); responder(atual, oi); } }}>
                <span className="quiz-option-marker" />
                <span>{p.options[oi]}</span>
              </button>
            );
          })}
        </div>
        <div className={'quiz-explain' + (escolha !== null ? ' shown' : '')} aria-live="polite">
          {escolha !== null && <><strong>{escolha === p.correct ? 'Certo! ' : 'Ainda não. '}</strong>{p.explain}</>}
        </div>
      </div>
      <div className="quiz-nav">
        {atual > 0 && <button type="button" className="quiz-anterior" onClick={() => setAtual(atual - 1)}>Anterior</button>}
        <button type="button" className="quiz-submit-btn" disabled={escolha === null} onClick={() => (ultima ? terminar() : setAtual(atual + 1))}>
          {ultima ? 'Ver resultado' : 'Próxima pergunta'}
        </button>
      </div>
    </>
  );
}

export function Revisar({ perguntas, marcadas }: { perguntas: Pergunta[]; marcadas: (number | null)[] }) {
  const erros = perguntas.filter((p, i) => marcadas[i] !== p.correct);
  if (!erros.length) return null;
  return (
    <div className="revisar">
      <h4>Para revisar</h4>
      <ul>{erros.map((p) => <li key={p.q}>{p.q}<span>{p.options[p.correct]}. {p.explain}</span></li>)}</ul>
      <p>Essas voltam na missão dos próximos dias.</p>
    </div>
  );
}
