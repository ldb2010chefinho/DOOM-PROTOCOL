// Títulos do reino: sobem conforme a fração de módulos concluídos (0 a 1).
export interface Rank {
  min: number;
  label: string;
}

export const RANKS: Rank[] = [
  { min: 0, label: 'Súdito' },
  { min: 0.26, label: 'Guarda latveriano' },
  { min: 0.51, label: 'Engenheiro do reino' },
  { min: 0.76, label: 'Conselheiro do trono' },
  { min: 1, label: 'Mestre de Latvéria' },
];

export function obterRank(fracao: number): Rank {
  let atual = RANKS[0];
  for (const rank of RANKS) {
    if (fracao >= rank.min) atual = rank;
  }
  return atual;
}
