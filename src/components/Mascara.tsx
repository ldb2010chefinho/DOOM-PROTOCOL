import mascara from '../assets/mascara.html?raw';
import brasao from '../assets/brasao.html?raw';
import { useEffect, useState } from 'react';

// Define a máscara do Doom uma única vez (um <symbol> SVG).
// Em qualquer lugar do site: <svg viewBox="0 0 200 240"><use href="#doom-mask" /></svg>
export default function Mascara() {
  return <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: mascara + brasao }} />;
}

// Atalho para desenhar a máscara com um tamanho/classe
export function Emblema({ className, mini = false }: { className: string; mini?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 200 240" role="img" aria-label="Máscara do Doctor Doom">
      <use href={mini ? '#doom-mask-mini' : '#doom-mask'} />
    </svg>
  );
}

// Brasão de Latvéria (escudo com coroa e losango)
export function Brasao({ className, aro = false }: { className: string; aro?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 200 200" role="img" aria-label="Brasão de Latvéria">
      <use href={aro ? '#latveria-aro' : '#latveria-crest'} />
    </svg>
  );
}

// Logo do header: a máscara e o brasão se alternam de tempos em tempos
export function LogoAlternada() {
  const [brasao, setBrasao] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setBrasao(b => !b), 7000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <span className="logo-troca">
      <Emblema className={'logo-emblem' + (brasao ? ' oculto' : '')} mini />
      <Brasao className={'logo-emblem' + (brasao ? '' : ' oculto')} />
    </span>
  );
}
