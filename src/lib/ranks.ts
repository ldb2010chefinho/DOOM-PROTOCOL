// Títulos do reino: sobem conforme a fração de módulos concluídos (0 a 1).
export interface Rank {
  min: number;
  label: string;
}

export const RANKS: Rank[] = [
  { min: 0, label: 'SÚDITO' },
  { min: 0.26, label: 'GUARDA LATVERIANO' },
  { min: 0.51, label: 'ENGENHEIRO DO REINO' },
  { min: 0.76, label: 'CONSELHEIRO DO TRONO' },
  { min: 1, label: 'MESTRE DE LATVÉRIA' },
];

export function obterRank(fracao: number): Rank {
  let atual = RANKS[0];
  for (const rank of RANKS) {
    if (fracao >= rank.min) atual = rank;
  }
  return atual;
}
