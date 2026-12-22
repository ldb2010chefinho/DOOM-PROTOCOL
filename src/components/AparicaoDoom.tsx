import { useEffect, useRef, useState } from 'react';
import { useProgresso } from '../hooks/useProgresso';
import { CenaTrono, DoomChamada, DoomMagia } from './Arte';

// Módulo aprovado: alterna entre chamada e bruxaria. Título novo: o trono.
export default function AparicaoDoom() {
  const { aprovados, rank } = useProgresso();
  const total = Object.keys(aprovados).length;
  const antes = useRef({ total, titulo: rank.label });
  const [fala, setFala] = useState<{ titulo: string; texto: string; subiu: boolean; chamada?: boolean } | null>(null);

  useEffect(() => {
    const anterior = antes.current;
    antes.current = { total, titulo: rank.label };
    if (total <= anterior.total) return; // nada novo (ou progresso zerado)
    setFala(
      rank.label !== anterior.titulo
        ? { titulo: `Novo título: ${rank.label}`, texto: 'Do trono, Doom reconhece o seu avanço.', subiu: true }
        : {
            titulo: total % 2 ? 'Chamada de Latvéria' : 'Protocolo conquistado',
            texto: `Módulos aprovados: ${total}. Doom está observando.`,
            subiu: false,
            chamada: total % 2 === 1,
          },
    );
  }, [total, rank.label]);

  useEffect(() => {
    if (!fala) return;
    const t = window.setTimeout(() => setFala(null), fala.subiu ? 12000 : 9000);
    return () => window.clearTimeout(t);
  }, [fala]);

  if (!fala) return null;

  return (
    <aside className={'aparicao' + (fala.subiu ? ' grande' : '')} role="status">
      {fala.subiu ? <CenaTrono /> : fala.chamada ? <DoomChamada /> : <DoomMagia />}
      <div className="aparicao-fala">
        <strong>{fala.titulo}</strong>
        {fala.texto}
        <br />
        <button type="button" onClick={() => setFala(null)}>{fala.chamada ? 'Encerrar' : 'Fechar'}</button>
      </div>
    </aside>
  );
}
