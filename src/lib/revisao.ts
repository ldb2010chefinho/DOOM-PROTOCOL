import { quizData, type Pergunta } from '../data/quiz';
import { LICOES } from '../data/licoes';
import { dataLocal } from './data';

// Revisão espaçada: o que foi errado volta em 1, 3 e 7 dias. Três acertos seguidos e sai da fila.
export const CHAVE_REVISAO = 'doomProtocol.revisao.v1';
const INTERVALOS = [1, 3, 7];

type Fila = Record<string, { n: number; dia: string }>; // chave: o enunciado

export function lerRevisao(): Fila {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(CHAVE_REVISAO) ?? '{}');
    return (v && typeof v === 'object' ? v : {}) as Fila;
  } catch {
    return {};
  }
}

export function registrarResposta(pergunta: Pergunta, acertou: boolean) {
  const fila = lerRevisao();
  const item = fila[pergunta.q];
  if (!acertou) fila[pergunta.q] = { n: 0, dia: dataLocal(-INTERVALOS[0]) };
  else if (item && item.dia <= dataLocal()) {
    const n = item.n + 1;
    if (n >= INTERVALOS.length) delete fila[pergunta.q];
    else fila[pergunta.q] = { n, dia: dataLocal(-INTERVALOS[n]) };
  } else return;
  try { localStorage.setItem(CHAVE_REVISAO, JSON.stringify(fila)); } catch { /* só em memória */ }
}

export const TODAS: Pergunta[] = [...Object.values(quizData).flat(), ...LICOES.flatMap((l) => l.perguntas)];
