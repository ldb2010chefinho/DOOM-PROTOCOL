import { useState } from 'react';
import { quizData } from '../data/quiz';
import { useProgresso } from '../hooks/useProgresso';
import { registrarCheckpoint } from '../lib/diario';
import { Guardiao } from './Arte';

const APROVACAO_MINIMA = 0.7; // 70% de acertos libera o módulo

export default function Quiz({ mod }: { mod: string }) {
  const perguntas = quizData[mod];
  const { respostas, definirResposta, concluirModulo, limparQuiz } = useProgresso();
  const [corrigido, setCorrigido] = useState(false);

  if (!perguntas) return null;

  const marcadas = respostas[mod] ?? new Array<number | null>(perguntas.length).fill(null);
  const acertos = perguntas.filter((p, i) => marcadas[i] === p.correct).length;
  const passou = acertos / perguntas.length >= APROVACAO_MINIMA;

  function corrigir() {
    setCorrigido(true);
    registrarCheckpoint();
    if (passou) concluirModulo(mod); // passar no checkpoint conclui o módulo
  }

  function refazer() {
    limparQuiz(mod);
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
              {p.options.map((opcao, oi) => {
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

        <button type="button" className="quiz-submit-btn" disabled={corrigido} onClick={corrigir}>
          Verificar respostas
        </button>

        {corrigido && (
          <div className="quiz-guardiao">
            <Guardiao tipo={passou ? 'automato-festa' : 'bruxa'} altura={122} />
            <p className="fala">{passou ? 'Excelente! Mais um protocolo dominado.' : 'Quase. Revise os pontos marcados e tente de novo.'}</p>
          </div>
        )}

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
      </div>
    </div>
  );
}
