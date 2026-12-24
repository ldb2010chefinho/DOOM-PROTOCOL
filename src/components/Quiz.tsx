import { useState } from 'react';
import { Link } from 'react-router-dom';
import { quizData } from '../data/quiz';
import { useProgresso } from '../hooks/useProgresso';
import { registrarConclusao } from '../lib/diario';
import { proximoPasso } from '../lib/ordem';
import { Guardiao } from './Arte';
import Comemoracao from './Comemoracao';
import Recompensa, { useAntes } from './Recompensa';
import Perguntas, { Revisar } from './Perguntas';

const APROVACAO_MINIMA = 0.7; // 70% de acertos libera o módulo

export default function Quiz({ mod }: { mod: string }) {
  const perguntas = quizData[mod];
  const { respostas, aprovados, licoes, rank, definirResposta, aprovarModulo, limparQuiz } = useProgresso();
  const antes = useAntes();
  const marcadas = (perguntas ?? []).map((_, i) => respostas[mod]?.[i] ?? null);
  // quem já viu o resultado volta direto nele; se faltou clicar em "Ver resultado", ainda precisa clicar
  const [fim, setFim] = useState(() => marcadas.every((m) => m !== null)
    && (!!aprovados[mod] || marcadas.filter((m, i) => m === perguntas[i].correct).length < APROVACAO_MINIMA * marcadas.length));
  const [tentativa, setTentativa] = useState(0);
  const [tituloAntes, setTituloAntes] = useState(rank.label);

  if (!perguntas) return null;

  const acertos = perguntas.filter((p, i) => marcadas[i] === p.correct).length;
  const passou = acertos / perguntas.length >= APROVACAO_MINIMA;
  const proximo = proximoPasso({ ...aprovados, [mod]: true }, licoes, mod);

  function terminar() {
    setTituloAntes(rank.label);
    setFim(true);
    if (passou) { aprovarModulo(mod); registrarConclusao(); } // passar na prova aprova o módulo
  }

  function refazer() {
    limparQuiz(mod);
    setTentativa((t) => t + 1);
    setFim(false);
  }

  return (
    <div className="card quiz-card reveal in-view" data-total={perguntas.length}>
      <h3>Prova do módulo</h3>
      <div className="quiz-container">
        {!fim && <Perguntas key={tentativa} perguntas={perguntas} marcadas={marcadas} responder={(q, o) => definirResposta(mod, q, o, perguntas.length)} terminar={terminar} />}
        {fim && (
          <>
            <div className={'quiz-result shown ' + (passou ? 'pass' : 'fail')} aria-live="polite">
              <span>
                {acertos}/{perguntas.length} respostas corretas —{' '}
                {passou ? 'Acesso liberado' : `Tente novamente (mínimo ${Math.round(APROVACAO_MINIMA * 100)}%)`}
              </span>
              <button type="button" className="quiz-retry-btn" onClick={refazer}>Refazer</button>
            </div>
            <Revisar perguntas={perguntas} marcadas={marcadas} />
            {passou ? (
              <div className="quiz-fim">
                <Comemoracao tituloAntes={tituloAntes} />
                <Recompensa antes={antes} />
                {proximo && <Link className="btn-primary quiz-proxima" to={proximo.rota}>Próxima lição: {proximo.titulo}</Link>}
              </div>
            ) : (
              <div className="quiz-guardiao">
                <Guardiao tipo="automato" />
                <p className="fala">Quase. Revise os pontos marcados e tente de novo.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
