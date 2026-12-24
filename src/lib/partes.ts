import { useSyncExternalStore } from 'react';

// No celular o módulo aparece uma parte por vez. Uma parte começa em cada bloco que tem título (h3);
// blocos sem título (objetivos, fontes) ficam junto da parte vizinha.
export function agrupar(filhos: Element[]): Element[][] {
  const grupos: Element[][] = [[]];
  let temTitulo = false;
  for (const el of filhos) {
    const titulo = el.matches('h3') || !!el.querySelector('h3');
    if (titulo && temTitulo) grupos.push([]);
    temTitulo ||= titulo;
    grupos[grupos.length - 1].push(el);
  }
  return grupos;
}

export interface Parte { titulo: string; cards: number }

export function partesDe(html: string): Parte[] {
  const corpo = new DOMParser().parseFromString(html, 'text/html').body;
  const cards = (el: Element) => el.querySelectorAll('.card').length + (el.matches('.card') ? 1 : 0);
  return agrupar([...corpo.children]).map((g) => ({
    titulo: g.map((el) => (el.matches('h3') ? el : el.querySelector('h3'))?.textContent).find(Boolean) ?? 'Conteúdo',
    cards: g.reduce((n, el) => n + cards(el), 0),
  }));
}

const consulta = window.matchMedia('(max-width: 768px)');
/** Tela de celular? (mesmo corte da barra de baixo) */
export const useCelular = () => useSyncExternalStore(
  (f) => { consulta.addEventListener('change', f); return () => consulta.removeEventListener('change', f); },
  () => consulta.matches,
);

/** Computador: telas largas, onde o mapa fica deitado */
const larga = window.matchMedia('(min-width: 1000px)');
export const useLargo = () => useSyncExternalStore(
  (f) => { larga.addEventListener('change', f); return () => larga.removeEventListener('change', f); },
  () => larga.matches,
);
