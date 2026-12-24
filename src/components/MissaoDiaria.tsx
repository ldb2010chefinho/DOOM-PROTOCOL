import { useMemo, useState } from 'react';
import { ACERTOS_DA_MISSAO, missaoDoDia, responder, PERGUNTAS_POR_DIA, type Diario } from '../lib/diario';
import { registrarResposta } from '../lib/revisao';
import { useProgresso } from '../hooks/useProgresso';
import { folgaDeOntem, lerPremios, VALOR } from '../lib/premios';
import { Guardiao } from './Arte';
import Recompensa, { Bau, useAntes } from './Recompensa';

export default function MissaoDiaria({ diario, setDiario }: { diario: Diario; setDiario: (d: Diario) => void }) {
  const { progresso, licoes, aprovados } = useProgresso();
  const antes = useAntes();
  // o baú só aparece para quem já concluiu algo: no primeiro acesso, menos é melhor
  const comecou = [licoes, aprovados].some((r) => Object.values(r).some(Boolean));
  const bauAberto = 'bau:' + diario.dia in lerPremios();
  // sorteia uma vez por dia; estudar mais no mesmo dia não troca as perguntas
  const perguntas = useMemo(() => missaoDoDia(diario, progresso, licoes), [diario.dia]); // eslint-disable-line react-hooks/exhaustive-deps
  // índice da pergunta na tela: fica nela depois de responder, até clicar em "Próxima"
  const [atual, setAtual] = useState(diario.escolhas.length);

  const [aberta, setAberta] = useState(diario.escolhas.length > 0);

  const respondidas = diario.escolhas.length;
  const acertos = diario.escolhas.filter((e, i) => e === perguntas[i].correct).length;
  const cumprida = respondidas >= PERGUNTAS_POR_DIA;
  const pergunta = perguntas[atual];
  const escolha = diario.escolhas[atual];
  const respondida = escolha !== undefined;
  const acertou = respondida && escolha === pergunta.correct;

  const fala = !pergunta
    ? acertos === PERGUNTAS_POR_DIA ? 'Missão perfeita! O reino está orgulhoso.' : 'Missão cumprida. Volte amanhã para manter a sequência.'
    : respondida
      ? acertou ? 'Acertou! Sistemas em festa.' : 'Errar faz parte do treino. Leia a explicação e siga.'
      : respondidas === 0
        ? folgaDeOntem() ? 'Você faltou ontem, mas uma folga guardada segurou sua sequência.' : diario.ofensiva > 0 ? `${diario.ofensiva === 1 ? 'Um dia' : diario.ofensiva + ' dias'} de treino em Latvéria. Vamos ao próximo?` : 'Três perguntas. Menos de 3 minutos. Vamos?'
        : 'Continue, falta pouco.';

  const tarefas = [
    { feita: cumprida, texto: `Responder ${PERGUNTAS_POR_DIA} perguntas (${Math.min(respondidas, PERGUNTAS_POR_DIA)}/${PERGUNTAS_POR_DIA})` },
    { feita: acertos >= ACERTOS_DA_MISSAO, texto: `Acertar pelo menos ${ACERTOS_DA_MISSAO} (${acertos}/${ACERTOS_DA_MISSAO})` },
    { feita: diario.checkpoint, texto: 'Concluir uma lição ou prova' },
  ];

  const feliz = acertos >= ACERTOS_DA_MISSAO;

  return (
    <section className="section missao" id="missao">
      <div className="section-header">
        <h2>Missão de hoje</h2>
      </div>

      <div className="missao-corpo">
        {(!aberta || !pergunta) && <div className="missao-guardiao">
          {!pergunta && <Guardiao tipo={feliz ? 'automato-festa' : 'automato'} />}
          <p className="fala" aria-live="polite">{fala}</p>
        </div>}

        <div className="card missao-card">
          {(!aberta || !pergunta) && <ul className="tarefas">
            {tarefas.map((t) => (
              <li key={t.texto} className={t.feita ? 'feita' : ''}>
                <span aria-hidden="true">{t.feita ? '◆' : '◇'}</span> {t.texto}
                {t.feita && <span className="sr-only"> (feita)</span>}
              </li>
            ))}
          </ul>}

          {comecou && (!aberta || !pergunta) && (
            <p className="missao-bau"><Bau aberto={bauAberto} />{bauAberto ? 'Baú do castelo aberto hoje.' : !pergunta && !feliz ? 'O baú do castelo volta amanhã.' : `As três tarefas abrem o baú do castelo: +${VALOR.bau} francos.`}</p>
          )}
          {pergunta && !aberta && <button type="button" className="quiz-submit-btn" onClick={() => setAberta(true)}>Fazer a missão</button>}
          {pergunta && aberta && (
            <div className="quiz-question">
              <div className="quiz-question-text">{atual + 1} de {PERGUNTAS_POR_DIA}: {pergunta.q}</div>
              <div className="quiz-options">
                {pergunta.ordem.map((oi) => {
                  let classe = 'quiz-option';
                  if (respondida) {
                    classe += ' disabled';
                    if (oi === pergunta.correct) classe += ' correct';
                    else if (oi === escolha) classe += ' wrong';
                  }
                  return (
                    <button key={oi} type="button" className={classe} disabled={respondida} onClick={() => { registrarResposta(pergunta, oi === pergunta.correct); setDiario(responder({ ...diario, ids: perguntas.map((x) => x.q) }, oi)); }}>
                      <span className="quiz-option-marker" />
                      <span>{pergunta.options[oi]}</span>
                    </button>
                  );
                })}
              </div>
              {respondida && (
                <>
                  <div className="quiz-explain shown">{pergunta.explain}</div>
                  <button type="button" className="quiz-submit-btn" onClick={() => setAtual(atual + 1)}>
                    {atual + 1 < PERGUNTAS_POR_DIA ? 'Próxima' : 'Ver resultado'}
                  </button>
                </>
              )}
            </div>
          )}
          {!pergunta && <><p>Você acertou {acertos} de {PERGUNTAS_POR_DIA} hoje.</p><Recompensa antes={antes} /></>}
        </div>
      </div>
    </section>
  );
}
