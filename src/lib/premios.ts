import { dataLocal } from './data';

// O que não dá para calcular pelo progresso: missões e baús por dia, selos ganhos e folgas.
// Cada prêmio tem uma chave com o dia, então ganhar duas vezes (ou juntar dois aparelhos) não duplica.
export const CHAVE_PREMIOS = 'doomProtocol.premios.v1';
export type Premios = Record<string, number>;

export const VALOR = { licao: 10, prova: 30, desafio: 20, missao: 10, bau: 25 };
export const MAX_FOLGAS = 2;

export function lerPremios(): Premios {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(CHAVE_PREMIOS) ?? '{}');
    return (v && typeof v === 'object' && !Array.isArray(v) ? v : {}) as Premios;
  } catch {
    return {};
  }
}

export function premiar(novos: Premios) {
  const atuais = lerPremios();
  if (Object.keys(novos).every((k) => k in atuais)) return;
  try { localStorage.setItem(CHAVE_PREMIOS, JSON.stringify({ ...novos, ...atuais })); } catch { /* só em memória */ }
}

const somar = (p: Premios, inicio: RegExp) => Object.entries(p).reduce((n, [k, v]) => (inicio.test(k) && typeof v === 'number' ? n + v : n), 0);

export const francosDosPremios = (p: Premios) => somar(p, /^(missao|bau):/);

/** Folgas guardadas: uma a cada 7 dias seguidos, gastas sozinhas quando a pessoa falta */
export const folgas = (p: Premios = lerPremios()) => Math.max(0, somar(p, /^folga/));
export const ganharFolga = () => { if (folgas() < MAX_FOLGAS) premiar({ ['folga-ganha:' + dataLocal()]: 1 }); };
export const folgaDeOntem = () => 'folga-usada:' + dataLocal(1) in lerPremios();
