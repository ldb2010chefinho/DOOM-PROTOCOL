import { MODULOS } from '../data/modulos';
import { TRILHAS } from '../data/trilhas';
import { licoesDe } from '../data/licoes';

// Uma ordem só para o menu, o botão "continuar" e a navegação entre páginas
export const ORDEM = TRILHAS.flatMap((t) => t.modulos);
export const OPCIONAIS = ['01L'];

/** Lugar do módulo na trilha dele: é o número que a pessoa vê */
export function lugar(num: string) {
  const trilha = TRILHAS.find((t) => t.modulos.includes(num))!;
  return { trilha, posicao: trilha.modulos.indexOf(num) + 1 };
}

export const modulo = (num: string) => MODULOS.find((m) => m.num === num)!;

// Um passo do caminho: uma lição, a prova de um módulo dividido, ou o módulo inteiro
export interface Passo { id: string; mod: string; titulo: string; rota: string; licao: boolean }

export function passosDe(num: string): Passo[] {
  const prova = { id: num, mod: num, rota: `/modulo/${num}`, licao: false };
  const licoes = licoesDe(num);
  if (!licoes.length) return [{ ...prova, titulo: modulo(num).titulo }];
  return [
    ...licoes.map((l) => ({ id: l.id, mod: num, titulo: l.titulo, rota: `/licao/${l.id}`, licao: true })),
    { ...prova, rota: `/modulo/${num}?parte=prova`, titulo: `Prova: ${modulo(num).curto}` },
  ];
}

export const PASSOS = ORDEM.flatMap(passosDe);

type Feitos = Record<string, boolean>;

// quem já passou na prova do módulo não precisa refazer as lições
export const feito = (p: Passo, aprovados: Feitos, licoes: Feitos) => !!aprovados[p.mod] || (p.licao && !!licoes[p.id]);

/** Primeiro passo por fazer depois de `depoisDe` (dando a volta); os opcionais não entram */
export function proximoPasso(aprovados: Feitos, licoes: Feitos, depoisDe?: string): Passo | undefined {
  const i = depoisDe ? PASSOS.findIndex((p) => p.id === depoisDe) + 1 : 0;
  return [...PASSOS.slice(i), ...PASSOS.slice(0, i)]
    .find((p) => p.id !== depoisDe && !OPCIONAIS.includes(p.mod) && !feito(p, aprovados, licoes));
}
