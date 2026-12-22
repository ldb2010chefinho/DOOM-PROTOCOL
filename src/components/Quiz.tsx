import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { quizData } from '../data/quiz';
import { useProgresso } from '../hooks/useProgresso';
import { registrarCheckpoint } from '../lib/diario';
import { Guardiao } from './Arte';
import Comemoracao from './Comemoracao';
import { modulo, proximoModulo } from '../lib/ordem';

const APROVACAO_MINIMA = 0.7; // 70% de acertos libera o módulo

export default function Quiz({ mod }: { mod: string }) {
  const perguntas = quizData[mod];
  const { respostas, aprovados, rank, definirResposta, aprovarModulo, limparQuiz } = useProgresso();
  const [corrigido, setCorrigido] = useState(false);
  const [tentativa, setTentativa] = useState(0);
  const [tituloAntes, setTituloAntes] = useState('');

  // ordem das alternativas sorteada a cada tentativa (o que se salva é o índice original)
  const ordens = useMemo(
    () => (perguntas ?? []).map((p) => p.options.map((_, i) => ({ i, k: Math.random() })).sort((a, b) => a.k - b.k).map((x) => x.i)),
    [perguntas, tentativa],
  );

  if (!perguntas) return null;

  const proximo = proximoModulo({ ...aprovados, [mod]: true }, mod);

  const marcadas = perguntas.map((_, i) => respostas[mod]?.[i] ?? null);
  const respondidas = marcadas.filter((m) => m !== null).length;
  const completo = respondidas === perguntas.length;
  const acertos = perguntas.filter((p, i) => marcadas[i] === p.correct).length;
  const passou = acertos / perguntas.length >= APROVACAO_MINIMA;

  function corrigir() {
    setTituloAntes(rank.label);
    setCorrigido(true);
    registrarCheckpoint();
    if (passou) aprovarModulo(mod); // passar no checkpoint aprova o módulo
  }

  function refazer() {
    limparQuiz(mod);
    setTentativa((t) => t + 1);
    setCorrigido(false);
  }

  return (
    <div className="card quiz-card reveal in-view">
      <h3>Checkpoint: teste seus conhecimentos</h3>
      <div className="quiz-container">
        {perguntas.map((p, qi) => (
          <div key={qi} className="quiz-question" role="radiogroup" aria-label={`${qi + 1}. ${p.q}`}>
            <div className="quiz-question-text">{qi + 1}. {p.q}</div>
            <div className="quiz-options">
              {ordens[qi].map((oi) => {
                const opcao = p.options[oi];
                const escolhida = marcadas[qi] === oi;
                let classe = 'quiz-option';
                if (escolhida) classe += ' selected';
                if (corrigido) {
                  classe += ' disabled';
                  if (oi === p.correct) classe += ' correct';
                  else if (escolhida) classe += ' wrong';
                }
                return (
                  <button
                    key={oi}
                    type="button"
                    className={classe}
                    role="radio"
                    aria-checked={escolhida}
                    onClick={() => { if (!corrigido) definirResposta(mod, qi, oi, perguntas.length); }}
                  >
                    <span className="quiz-option-marker" />
                    <span>{opcao}</span>
                  </button>
                );
              })}
            </div>
            <div className={'quiz-explain' + (corrigido ? ' shown' : '')} aria-live="polite">
              {corrigido ? p.explain : ''}
            </div>
          </div>
        ))}

        <button type="button" className="quiz-submit-btn" disabled={corrigido || !completo} onClick={corrigir}>
          {completo || corrigido ? 'Verificar respostas' : `Responda todas (${respondidas}/${perguntas.length})`}
        </button>

        <div className={'quiz-result' + (corrigido ? ' shown ' + (passou ? 'pass' : 'fail') : '')} aria-live="polite">
          {corrigido && (
            <>
              <span>
                {acertos}/{perguntas.length} respostas corretas —{' '}
                {passou ? 'Acesso liberado' : `Tente novamente (mínimo ${Math.round(APROVACAO_MINIMA * 100)}%)`}
              </span>
              {!passou && (
                <button type="button" className="quiz-retry-btn" onClick={refazer}>Refazer quiz</button>
              )}
            </>
          )}
        </div>

        {corrigido && passou && (
          <div className="quiz-fim">
            <Comemoracao tituloAntes={tituloAntes} />
            {proximo && (
              <Link className="btn-primary quiz-proxima" to={`/modulo/${proximo}`}>
                Próxima lição: {modulo(proximo).curto}
              </Link>
            )}
          </div>
        )}
        {corrigido && !passou && (
          <div className="quiz-guardiao">
            <Guardiao tipo="automato" altura={122} />
            <p className="fala">Quase. Revise os pontos marcados e tente de novo.</p>
          </div>
        )}
      </div>
    </div>
  );
}
