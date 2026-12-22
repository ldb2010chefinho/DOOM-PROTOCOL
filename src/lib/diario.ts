import { quizData, type Pergunta } from '../data/quiz';

// Missão diária: 3 perguntas por dia e uma sequência de dias seguidos.
const CHAVE = 'doomProtocol.diario.v1';
export const PERGUNTAS_POR_DIA = 3;

export interface Diario {
  dia: string;              // dia das escolhas abaixo (AAAA-MM-DD, horário local)
  escolhas: number[];       // alternativa marcada em cada pergunta já respondida
  checkpoint: boolean;      // corrigiu algum checkpoint de módulo hoje?
  ofensiva: number;         // dias seguidos com a missão cumprida
  ultimoCumprido: string;   // último dia em que as 3 perguntas foram respondidas
}

export function dataLocal(diasAtras = 0): string {
  const d = new Date();
  d.setDate(d.getDate() - diasAtras);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
}

export function lerDiario(): Diario {
  const hoje = dataLocal();
  const vazio: Diario = { dia: hoje, escolhas: [], checkpoint: false, ofensiva: 0, ultimoCumprido: '' };
  try {
    const salvo = { ...vazio, ...(JSON.parse(localStorage.getItem(CHAVE) ?? '{}') as Partial<Diario>) };
    // virou o dia: zera as tarefas, mantém a sequência
    if (salvo.dia !== hoje) Object.assign(salvo, { dia: hoje, escolhas: [], checkpoint: false });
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

export function responder(d: Diario, opcao: number): Diario {
  const novo = { ...d, escolhas: [...d.escolhas, opcao] };
  if (novo.escolhas.length === PERGUNTAS_POR_DIA && novo.ultimoCumprido !== novo.dia) {
    novo.ofensiva += 1;
    novo.ultimoCumprido = novo.dia;
  }
  gravarDiario(novo);
  return novo;
}

export function registrarCheckpoint() {
  gravarDiario({ ...lerDiario(), checkpoint: true });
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

export function perguntasDoDia(dia: string): (Pergunta & { ordem: number[] })[] {
  const sorte = sorteador(dia);
  return embaralhar(Object.values(quizData).flat(), sorte)
    .slice(0, PERGUNTAS_POR_DIA)
    .map((p) => ({ ...p, ordem: embaralhar(p.options.map((_, i) => i), sorte) }));
}
