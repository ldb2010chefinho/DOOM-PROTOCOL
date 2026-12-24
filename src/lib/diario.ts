import { quizData, type Pergunta } from '../data/quiz';
import { LICOES } from '../data/licoes';
import { dataLocal } from './data';
import { lerRevisao, TODAS } from './revisao';
import { folgas, ganharFolga, premiar, VALOR } from './premios';

// Missão diária: 3 perguntas por dia e uma sequência de dias seguidos.
const CHAVE = 'doomProtocol.diario.v1';
export const PERGUNTAS_POR_DIA = 3;

export interface Diario {
  dia: string;              // dia das escolhas abaixo (AAAA-MM-DD, horário local)
  ids?: string[];           // enunciados sorteados no dia
  escolhas: number[];       // alternativa marcada em cada pergunta já respondida
  checkpoint: boolean;      // concluiu alguma lição ou prova hoje?
  ofensiva: number;         // dias seguidos com a missão cumprida
  ultimoCumprido: string;   // último dia em que as 3 perguntas foram respondidas
}

export function lerDiario(): Diario {
  const hoje = dataLocal();
  const vazio: Diario = { dia: hoje, escolhas: [], checkpoint: false, ofensiva: 0, ultimoCumprido: '' };
  try {
    const salvo = { ...vazio, ...(JSON.parse(localStorage.getItem(CHAVE) ?? '{}') as Partial<Diario>) };
    if (!Array.isArray(salvo.escolhas)) salvo.escolhas = [];
    // virou o dia: zera as tarefas, mantém a sequência
    if (salvo.dia !== hoje) Object.assign(salvo, { dia: hoje, ids: undefined, escolhas: [], checkpoint: false });
    // faltou só ontem e tem folga guardada: ela segura a sequência
    if (salvo.ofensiva > 0 && salvo.ultimoCumprido === dataLocal(2) && folgas() > 0) {
      premiar({ ['folga-usada:' + dataLocal(1)]: -1 });
      salvo.ultimoCumprido = dataLocal(1);
      gravarDiario(salvo);
    }
    if (salvo.ultimoCumprido !== hoje && salvo.ultimoCumprido !== dataLocal(1)) salvo.ofensiva = 0;
    return salvo;
  } catch {
    return vazio;
  }
}

export function gravarDiario(d: Diario) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(d));
  } catch {
    /* sem localStorage: a missão vale só enquanto a página estiver aberta */
  }
}

// um dia conta para a sequência uma vez só, seja pela missão ou por uma lição
function contarDia(d: Diario) {
  if (d.ultimoCumprido === d.dia) return;
  d.ofensiva += 1;
  d.ultimoCumprido = d.dia;
  if (d.ofensiva % 7 === 0) ganharFolga();
}

export const ACERTOS_DA_MISSAO = 2;
export function tarefasDoDia(d: Diario) {
  const respondidas = Math.min(d.escolhas.length, PERGUNTAS_POR_DIA);
  const acertos = d.escolhas.filter((e, i) => TODAS.find((p) => p.q === d.ids?.[i])?.correct === e).length;
  return [
    { feita: respondidas >= PERGUNTAS_POR_DIA, texto: `Responder ${PERGUNTAS_POR_DIA} perguntas (${respondidas}/${PERGUNTAS_POR_DIA})` },
    { feita: acertos >= ACERTOS_DA_MISSAO, texto: `Acertar pelo menos ${ACERTOS_DA_MISSAO} (${acertos}/${ACERTOS_DA_MISSAO})` },
    { feita: d.checkpoint, texto: 'Concluir uma lição ou prova' },
  ];
}
/** As três tarefas do dia feitas: o baú abre */
function conferirBau(d: Diario) {
  if (tarefasDoDia(d).every((t) => t.feita)) premiar({ ['bau:' + d.dia]: VALOR.bau });
}

export function responder(d: Diario, opcao: number): Diario {
  const novo = { ...d, escolhas: [...d.escolhas, opcao] };
  if (novo.escolhas.length === PERGUNTAS_POR_DIA) {
    contarDia(novo);
    premiar({ ['missao:' + novo.dia]: VALOR.missao });
    conferirBau(novo);
  }
  gravarDiario(novo);
  return novo;
}

export function registrarConclusao() {
  const d = { ...lerDiario(), checkpoint: true };
  contarDia(d);
  conferirBau(d);
  gravarDiario(d);
}

// Sorteio com semente: o mesmo dia sempre traz as mesmas perguntas, na mesma ordem
function sorteador(semente: string) {
  let x = [...semente].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0;
  return () => {
    x = (x + 0x6d2b79f5) >>> 0;
    let t = Math.imul(x ^ (x >>> 15), 1 | x);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function embaralhar<T>(lista: T[], sorte: () => number): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(sorte() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

/** Só o que a pessoa já estudou; no primeiro dia, o módulo 01 */
function estudadas(vistos: Record<string, boolean>, licoes: Record<string, boolean>): Pergunta[] {
  const lista = [
    ...LICOES.filter((l) => licoes[l.id] || vistos[l.mod]).flatMap((l) => l.perguntas),
    ...Object.entries(quizData).filter(([m]) => vistos[m]).flatMap(([, q]) => q),
  ];
  return lista.length >= PERGUNTAS_POR_DIA ? lista : [...LICOES.filter((l) => l.mod === '01').flatMap((l) => l.perguntas), ...quizData['01']];
}

/** Perguntas do dia: primeiro os erros que venceram, depois sorteio. Ficam gravadas até virar o dia. */
export function missaoDoDia(d: Diario, vistos: Record<string, boolean>, licoes: Record<string, boolean>) {
  let lista = (d.ids ?? []).map((id) => TODAS.find((p) => p.q === id)).filter((p): p is Pergunta => !!p);
  if (lista.length !== PERGUNTAS_POR_DIA) {
    const fila = lerRevisao();
    const vencidas = TODAS.filter((p) => fila[p.q] && fila[p.q].dia <= d.dia);
    const resto = embaralhar(estudadas(vistos, licoes).filter((p) => !vencidas.includes(p)), sorteador(d.dia));
    lista = [...vencidas, ...resto].slice(0, PERGUNTAS_POR_DIA);
    gravarDiario({ ...lerDiario(), ids: lista.map((p) => p.q) });
  }
  return lista.map((p) => ({ ...p, ordem: embaralhar(p.options.map((_, i) => i), sorteador(d.dia + p.q)) }));
}
