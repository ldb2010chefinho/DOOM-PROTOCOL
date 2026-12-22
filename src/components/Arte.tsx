import { useEffect, useState } from 'react';
import cenaDoom from '../assets/pixel/cena-doom.png';
import bandeira from '../assets/pixel/bandeira.png';
import seloDoom from '../assets/pixel/selo-doom.png';
import brasao from '../assets/pixel/brasao.png';

// A arte em pixel é gerada por scripts/pixel-art.py.
// Cada animação é uma tira de 8 quadros; o CSS anda um quadro por vez (steps).

export function CenaDoom() {
  return (
    <div className="sprite cena-doom">
      <img src={cenaDoom} alt="Doctor Doom de corpo inteiro diante de um arco, entre estandartes de Latvéria" />
    </div>
  );
}

export function Bandeira() {
  return (
    <div className="sprite bandeira">
      <img src={bandeira} alt="Bandeira de Latvéria" />
    </div>
  );
}

// Logo do header: o selo do Doom e o brasão se alternam de tempos em tempos
export function LogoAlternada() {
  const [mostraBrasao, setMostraBrasao] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setMostraBrasao(v => !v), 7000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <span className="logo-troca" aria-hidden="true">
      <img src={seloDoom} alt="" className={mostraBrasao ? 'oculto' : ''} />
      <img src={brasao} alt="" className={mostraBrasao ? '' : 'oculto'} />
    </span>
  );
}
