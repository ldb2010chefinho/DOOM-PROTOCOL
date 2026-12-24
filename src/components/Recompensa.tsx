import { useEffect, useState } from 'react';
import { useProgresso } from '../hooks/useProgresso';
import { VALOR } from '../lib/premios';
import { estadoAtual, guardarSelos, SELOS, temSelo } from '../lib/recompensas';

// Baú em pixel, desenhado aqui: fechado ou aberto
export function Bau({ aberto }: { aberto: boolean }) {
  return (
    <svg className="bau" viewBox="0 0 16 14" width="48" height="42" shapeRendering="crispEdges" aria-hidden="true">
      {aberto && <path fill="#f4e66a" d="M4 5h8v2H4zM6 3h1v2H6zM10 2h1v3h-1zM8 4h1v1H8z" />}
      <path fill="#1f5c35" d={aberto ? 'M1 0h14v3H1z' : 'M2 2h12v1h1v4H1V3h1z'} />
      <path fill="#2f8a4e" d="M1 7h14v6H1z" />
      <path fill="#d0c416" d={aberto ? 'M1 7h14v1H1zM7 8h2v3H7zM1 0h1v3H1zM14 0h1v3h-1z' : 'M1 7h14v1H1zM7 6h2v4H7zM3 2h1v5H3zM12 2h1v5h-1z'} />
      <path fill="#0b2214" d="M1 13h14v1H1zM3 8h1v5H3zM12 8h1v5h-1z" />
    </svg>
  );
}

/** Foto do progresso ao abrir a tela; no fim, Recompensa mostra só o que mudou */
export function useAntes() {
  const { aprovados, licoes } = useProgresso();
  return useState(() => estadoAtual(aprovados, licoes))[0];
}

export default function Recompensa({ antes }: { antes: ReturnType<typeof useAntes> }) {
  const { aprovados, licoes } = useProgresso();
  const agora = estadoAtual(aprovados, licoes);
  useEffect(() => guardarSelos(agora));

  const ganho = agora.francos - antes.francos;
  const bau = Object.keys(agora.premios).some((k) => k.startsWith('bau:') && !(k in antes.premios));
  const novos = SELOS.filter((s) => temSelo(s, agora) && !temSelo(s, antes));
  if (ganho <= 0 && !novos.length) return null;

  return (
    <div className="recompensa">
      {bau && <Bau aberto />}
      <div>
        {ganho > 0 && <p><strong>+{ganho} francos latverianos</strong>{bau && `, com ${VALOR.bau} do baú do castelo`}</p>}
        {novos.map((s) => <p key={s.id}><strong>◆ Selo novo: {s.nome}.</strong> {s.nota}</p>)}
      </div>
    </div>
  );
}
