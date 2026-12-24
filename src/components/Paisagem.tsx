import type { ReactNode } from 'react';
import { pintura } from './Mapa';

/** Faixa com uma das pinturas de Latvéria no alto da página; `foco` é o trecho que aparece */
export default function Paisagem({ cena, foco, children }: { cena: number; foco: string; children: ReactNode }) {
  return (
    <div className="paisagem">
      <img src={pintura(cena)} alt="" style={{ objectPosition: foco }} />
      <div>{children}</div>
    </div>
  );
}
