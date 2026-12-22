import cenaDoom from '../assets/pixel/cena-doom.png';
import doomTrono from '../assets/pixel/doom-trono.png';
import bandeira from '../assets/pixel/bandeira.png';
import brasao from '../assets/pixel/brasao.png';
import automato from '../assets/pixel/automato.png';
import automatoFesta from '../assets/pixel/automato-festa.png';
import bruxa from '../assets/pixel/bruxa.png';
import bruxaMagia from '../assets/pixel/bruxa-magia.png';

// A arte em pixel é gerada por scripts/pixel-art.py.
// Cada animação é uma tira de 8 quadros; o CSS anda um quadro por vez (steps).

// De pé, corpo inteiro (tira de 8 quadros)
export function CenaDoom() {
  return (
    <div className="sprite cena-doom">
      <img src={cenaDoom} alt="Doctor Doom de pé, de corpo inteiro" />
    </div>
  );
}

// Só o rosto, recortado do mesmo desenho
export function DoomChamada() {
  return (
    <div className="sprite doom-chamada">
      <img src={cenaDoom} alt="Doctor Doom em uma chamada" />
    </div>
  );
}

// O mesmo desenho, com bruxaria por cima
export function DoomMagia() {
  return (
    <div className="doom-magia">
      <CenaDoom />
      <i className="orbe esquerda" aria-hidden="true" />
      <i className="orbe direita" aria-hidden="true" />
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

export function Logo() {
  return <img className="logo-brasao" src={brasao} alt="" width={32} height={32} />;
}
