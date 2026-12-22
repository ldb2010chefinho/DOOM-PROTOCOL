import { useEffect, useState } from 'react';
import cenaDoom from '../assets/pixel/cena-doom.png';
import doomTrono from '../assets/pixel/doom-trono.png';
import bandeira from '../assets/pixel/bandeira.png';
import seloDoom from '../assets/pixel/selo-doom.png';
import brasao from '../assets/pixel/brasao.png';
import automato from '../assets/pixel/automato.png';
import automatoFesta from '../assets/pixel/automato-festa.png';
import bruxa from '../assets/pixel/bruxa.png';
import bruxaMagia from '../assets/pixel/bruxa-magia.png';

// A arte em pixel é gerada por scripts/pixel-art.py.
// Cada animação é uma tira de 8 quadros; o CSS anda um quadro por vez (steps).

export function CenaDoom() {
  return (
    <div className="sprite cena-doom">
      <img src={cenaDoom} alt="Doctor Doom de corpo inteiro diante de um arco, entre estandartes de Latvéria" />
    </div>
  );
}

export function CenaTrono() {
  return (
    <div className="cena-trono">
      <img src={doomTrono} width={168} height={260} alt="Doctor Doom sentado no trono de Latvéria" />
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

// Guardiões: medidas de um quadro, iguais às impressas por scripts/pixel-art.py
const GUARDIOES = {
  automato: { src: automato, w: 89, h: 183, alt: 'Autômato guardião' },
  'automato-festa': { src: automatoFesta, w: 113, h: 183, alt: 'Autômato guardião comemorando' },
  bruxa: { src: bruxa, w: 93, h: 183, alt: 'Bruxa de Latvéria' },
  'bruxa-magia': { src: bruxaMagia, w: 106, h: 194, alt: 'Bruxa de Latvéria fazendo magia' },
};

export function Guardiao({ tipo, altura = 183 }: { tipo: keyof typeof GUARDIOES; altura?: number }) {
  const g = GUARDIOES[tipo];
  return (
    <div className="sprite guardiao" style={{ width: Math.round((g.w * altura) / g.h), aspectRatio: `${g.w} / ${g.h}` }}>
      <img src={g.src} alt={g.alt} />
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
