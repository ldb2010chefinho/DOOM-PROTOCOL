import { MODULOS } from '../data/modulos';
import { TRILHAS } from '../data/trilhas';

// Uma ordem só para o menu, o botão "continuar" e a navegação entre páginas
export const ORDEM = TRILHAS.flatMap((t) => t.modulos);

export const modulo = (num: string) => MODULOS.find((m) => m.num === num)!;

/** Primeiro módulo ainda não aprovado, começando depois de `depoisDe` (e dando a volta) */
export function proximoModulo(aprovados: Record<string, boolean>, depoisDe?: string): string | undefined {
  const i = depoisDe ? ORDEM.indexOf(depoisDe) + 1 : 0;
  return [...ORDEM.slice(i), ...ORDEM.slice(0, i)].find((n) => !aprovados[n] && n !== depoisDe);
}
