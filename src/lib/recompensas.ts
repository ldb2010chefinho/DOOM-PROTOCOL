import { TRILHAS } from '../data/trilhas';
import { DESAFIOS } from '../data/desafios';
import { lerDiario } from './diario';
import { francosDosPremios, lerPremios, premiar, VALOR, type Premios } from './premios';

type Feitos = Record<string, boolean>;

export interface Estado { licoes: number; provas: number; desafios: number; ofensiva: number; francos: number; trilhas: number; premios: Premios }

const contar = (r: Feitos) => Object.values(r).filter(Boolean).length;

function desafiosFeitos(): number {
  try {
    const v: unknown = JSON.parse(localStorage.getItem('doomProtocol.maquina.v1') ?? '[]');
    return Array.isArray(v) ? DESAFIOS.filter((d) => v.includes(d.id)).length : 0;
  } catch {
    return 0;
  }
}

/** Os francos saem do próprio progresso: refazer uma lição não paga de novo */
export function estadoAtual(aprovados: Feitos, licoes: Feitos): Estado {
  const premios = lerPremios();
  const e = { licoes: contar(licoes), provas: contar(aprovados), desafios: desafiosFeitos() };
  return {
    ...e, premios,
    ofensiva: lerDiario().ofensiva,
    trilhas: TRILHAS.filter((t) => t.modulos.every((m) => aprovados[m])).length,
    francos: e.licoes * VALOR.licao + e.provas * VALOR.prova + e.desafios * VALOR.desafio + francosDosPremios(premios),
  };
}

export interface Selo { id: string; nome: string; como: string; nota: string; ganhou: (e: Estado) => boolean }

// Referências ao universo do Doom. As notas são curiosidades dos quadrinhos.
export const SELOS: Selo[] = [
  { id: 'doomstadt', nome: 'Portões de Doomstadt', como: 'Conclua a primeira lição', nota: 'Doomstadt é a capital de Latvéria.', ganhou: (e) => e.licoes >= 1 },
  { id: 'calculos', nome: 'Cálculos conferidos', como: 'Passe na primeira prova', nota: 'Reed Richards avisou que os cálculos de Doom tinham um erro. Doom ligou a máquina mesmo assim.', ganhou: (e) => e.provas >= 1 },
  { id: 'laboratorio', nome: 'Laboratório do castelo', como: 'Resolva um desafio na máquina', nota: 'O Castelo Doom é a sede do poder em Latvéria.', ganhou: (e) => e.desafios >= 1 },
  { id: 'quarteto', nome: 'À altura do Quarteto', como: 'Passe em 4 provas', nota: 'Senhor Fantástico, Mulher Invisível, Tocha Humana e Coisa: uma prova para cada.', ganhou: (e) => e.provas >= 4 },
  { id: 'patrulha', nome: 'Patrulha dos robôs', como: 'Estude 7 dias seguidos', nota: 'Os robôs de Doom vigiam o reino todos os dias.', ganhou: (e) => e.ofensiva >= 7 },
  { id: 'cofre', nome: 'Cofre real', como: 'Junte 500 francos', nota: 'O franco latveriano é a moeda do país.', ganhou: (e) => e.francos >= 500 },
  { id: 'rival', nome: 'Rival de Richards', como: 'Passe em 12 provas', nota: 'Doom e Reed Richards são rivais desde a faculdade.', ganhou: (e) => e.provas >= 12 },
  { id: 'feitico', nome: 'Ciência e feitiçaria', como: 'Complete uma trilha', nota: 'Doom domina as duas artes.', ganhou: (e) => e.trilhas >= 1 },
  { id: 'baxter', nome: 'Convite ao Edifício Baxter', como: 'Resolva todos os desafios da máquina', nota: 'É a sede do Quarteto. Você entra com autorização, claro.', ganhou: (e) => e.desafios >= DESAFIOS.length },
];

// selo ganho não se perde, mesmo que a sequência acabe
export const temSelo = (s: Selo, e: Estado) => 'selo:' + s.id in e.premios || s.ganhou(e);
export const guardarSelos = (e: Estado) => premiar(Object.fromEntries(SELOS.filter((s) => temSelo(s, e)).map((s) => ['selo:' + s.id, 0])));
