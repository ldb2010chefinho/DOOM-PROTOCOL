import { useSyncExternalStore } from 'react';

export type EstiloMascara = 'classica' | 'pixel';
const CHAVE = 'doomProtocol.mascara';
const ouvintes = new Set<() => void>();

// ?mascara=pixel (ou classica) na URL vale uma vez, ao abrir o site, e fica salvo
try {
  const q = new URLSearchParams(window.location.search).get('mascara');
  if (q === 'pixel' || q === 'classica') localStorage.setItem(CHAVE, q);
} catch { /* sem storage */ }

function ler(): EstiloMascara {
  try { return localStorage.getItem(CHAVE) === 'pixel' ? 'pixel' : 'classica'; } catch { return 'classica'; }
}

export function alternarMascara() {
  try { localStorage.setItem(CHAVE, ler() === 'pixel' ? 'classica' : 'pixel'); } catch { /* sem storage */ }
  ouvintes.forEach(f => f());
}

export function useEstiloMascara(): EstiloMascara {
  return useSyncExternalStore(
    f => { ouvintes.add(f); return () => { ouvintes.delete(f); }; },
    ler,
    () => 'classica' as EstiloMascara,
  );
}
