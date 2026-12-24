import type { ReactElement } from 'react';
import cenaDoom from '../assets/pixel/cena-doom.png';

// Latvéria em pixel, desenhada aqui. A jornada tem um cenário por módulo, em seis regiões:
// aldeias, Bosque de Doom, Cárpatos, Doomstadt, as muralhas e, por fim, dentro do Castelo Doom.
// As animações só mexem em posição e transparência, e param se o aparelho pedir menos movimento.

export const LUGARES = [
  'Aldeia do vale', 'Moinho velho', 'Feira da aldeia', 'Ponte do rio Kline',
  'Bosque de Doom', 'Clareira dos vaga-lumes', 'Torre esquecida', 'Cachoeira de Doom',
  'Sopé dos Cárpatos', 'Passo da neve', 'Monte Sorcista', 'Monte Victorum',
  'Portões de Doomstadt', 'Cidade velha', 'Praça de Doomstadt', 'Telhados de Doomstadt',
  'Muralhas do castelo', 'Pátio dos autômatos', 'Jardim real', 'Torre de vigia',
  'Grande salão', 'Biblioteca de feitiçaria', 'Laboratório', 'Sala do trono',
];

export const L = 360, A = 516, LL = 1280, LA = 640;
const PORTAO: [number, number] = [180, 168];
const PORTAO_LARGO: [number, number] = [1060, 372];

/** Onde cada marco fica: as lições sobem em zigue-zague e a prova é o fim da estrada */
export function postos(total: number): [number, number][] {
  const n = total - 1;
  const lados = [104, 254, 140, 270, 96, 230];
  return [...Array(n)].map((_, i): [number, number] => [lados[i % lados.length], n === 1 ? 340 : Math.round(432 - (i * 198) / (n - 1))]).concat([PORTAO]);
}

/** No computador o mapa é deitado: a estrada vai da esquerda para a direita */
export function postosLargos(total: number): [number, number][] {
  const n = total - 1;
  return [...Array(n)].map((_, i): [number, number] => [n === 1 ? 560 : Math.round(230 + (i * 620) / (n - 1)), i % 2 ? 450 : 540]).concat([PORTAO_LARGO]);
}

// ---------- Peças. Cada uma é desenhada com o pé no ponto (0, 0). ----------
const janela = (x: number, y: number, a = 0) => <path className="anima pisca" style={{ animationDelay: `${a}s` }} fill="#f4e66a" d={`M${x} ${y}h7v7h-7z`} />;

const casa = (a: number) => (
  <>
    <path fill="#22352b" d="M-18-22h36v22h-36z" />
    <path fill="#5a1f1c" d="M-21-22h42v-4h-6v-4h-6v-4h-6v-4h-6v4h-6v4h-6v4h-6z" />
    <path fill="#3a2a22" d="M6-42h6v12H6z" />
    <path className="anima fumaca" style={{ animationDelay: `${a}s` }} fill="#5d6b66" d="M6-50h6v6H6z" />
    {janela(-12, -16, a)}{janela(5, -16, a + 1.3)}
  </>
);

const pinheiro = (cor: string, a: number) => (
  <path className="anima balanca" style={{ animationDelay: `${a}s` }} fill={cor} d="M-2-30h4v6h4v6h4v6h4v6H2v8h-4v-8h-12v-6h4v-6h4v-6h4z" />
);

const moinho = (
  <>
    <path fill="#3b3a30" d="M-14 0l4-46h20l4 46z" />
    <path fill="#5a1f1c" d="M-14-46h28l-14-14z" />
    <g transform="translate(0 -46)"><path className="anima gira" fill="#cfc9a6" d="M-2-34h4v32h32v4H2v32h-4V2h-32v-4h32z" /></g>
    {janela(-3, -20)}
  </>
);

const tenda = (cor: string) => (
  <>
    <path fill="#3a2a22" d="M-18-20h3v20h-3zM15-20h3v20h-3zM-18-8h36v5h-36z" />
    <path fill={cor} d="M-22-20h44l-8-12h-28z" />
    <path fill="#f4ecc0" d="M-10-32h6l-3 12h-7zM4-32h6l4 12H7z" />
  </>
);

const torreVelha = (a: number) => (
  <>
    <path fill="#27343a" d="M-12 0v-52h6v6h4v-10h8v8h6v48z" />
    <path fill="#35464d" d="M-12 0v-52h5V0z" />
    {janela(-3, -34, a)}
  </>
);

const morcego = <path fill="#05090a" d="M-10-2h4v-2h3v3h6v-3h3v2h4v4h-3v-2h-3v3h-8v-3h-3v2h-3z" />;

const pico = (neve: string) => (
  <>
    <path fill="#22393d" d="M-44 0l32-48h8l8 10 8-6 32 44z" />
    <path fill={neve} d="M-12-48h8l8 10 8-6 8 12-8-4-8 6-8-8-10 6z" />
  </>
);

const predio = (alto: number, a: number) => (
  <>
    <path fill="#1f2c31" d={`M-14 ${-alto}h28V0h-28z`} />
    <path fill="#1f5c35" d={`M-17 ${-alto}l17-18 17 18z`} />
    {janela(-9, -alto + 9, a)}{janela(2, -alto + 9, a + 0.7)}{janela(-9, -alto + 25, a + 1.9)}
  </>
);

const bandeira = (a: number) => (
  <>
    <path fill="#8a8668" d="M-1-52h3V0h-3z" />
    <path className="anima tremula" style={{ animationDelay: `${a}s` }} fill="#1f6b3b" d="M2-52h22v6l-6 4 6 4v4H2z" />
    <path fill="#d0c416" d="M7-46h6v6H7z" />
  </>
);

const tocha = (a: number) => (
  <>
    <path fill="#5a4a2a" d="M-2-24h4V0h-4z" />
    <path className="anima chama" style={{ animationDelay: `${a}s` }} fill="#4dff63" d="M-5-26h10v-6H3v-6H0v-4h-3v6h-2z" />
  </>
);

const muro = (
  <>
    <path fill="#27343a" d="M-30-26h60V0h-60z" />
    <path fill="#35464d" d="M-30-34h10v8h-10zM-10-34h10v8h-10zM10-34h10v8h-10z" />
    <path fill="#1f2c31" d="M-30-13h60v2h-60zM-12-26h2v13h-2zM8-11h2v11H8z" />
  </>
);

const automatozinho = (a: number) => (
  <g className="anima marcha" style={{ animationDelay: `${a}s` }}>
    <path fill="#8fa0a8" d="M-5-30h10v9H-5zM-8-20h16v12H-8zM-6-8h4v8h-4zM2-8h4v8H2z" />
    <path fill="#1f6b3b" d="M-11-20h3v16h-3zM8-20h3v16H8z" />
    <path className="anima pisca" fill="#4dff63" d="M-3-27h2v2h-2zM1-27h2v2H1z" />
  </g>
);

const sebe = (
  <>
    <path fill="#1a5230" d="M-20-14h40V0h-40zM-14-22h28v8h-28z" />
    <path fill="#c0392b" d="M-10-16h4v4h-4zM6-12h4v4H6zM-2-20h4v4h-4z" />
  </>
);

const coluna = (a: number) => (
  <>
    <path fill="#35464d" d="M-9-70h18v70H-9z" />
    <path fill="#4a5f66" d="M-13-76h26v8h-26zM-13-6h26v6h-26zM-9-68h4v62h-4z" />
    <path className="anima chama" style={{ animationDelay: `${a}s` }} fill="#4dff63" d="M-4-44h8v-6H2v-5h-4v5h-2z" />
  </>
);

const estante = (
  <>
    <path fill="#3a2a22" d="M-22-56h44V0h-44z" />
    <path fill="#1f6b3b" d="M-18-52h6v12h-6zM-2-52h6v12h-6zM-10-34h6v12h-6zM8-16h6v12H8z" />
    <path fill="#c0392b" d="M-10-52h6v12h-6zM6-34h6v12H6zM-18-16h6v12h-6z" />
    <path fill="#d0c416" d="M8-52h6v12H8zM-18-34h6v12h-6zM-2-16h6v12h-6z" />
    <path fill="#8a7a50" d="M-22-40h44v3h-44zM-22-22h44v3h-44z" />
  </>
);

const frasco = (a: number) => (
  <>
    <path fill="#35464d" d="M-20-10h40v5h-40zM-17-5h4v5h-4zM13-5h4v5h-4z" />
    <path fill="#9fc6c0" d="M-4-34h8v10l8 14h-24l8-14z" />
    <path fill="#4dff63" d="M-8-16h16l4 6h-24z" />
    <path className="anima fumaca" style={{ animationDelay: `${a}s` }} fill="#4dff63" d="M-3-42h6v6h-6z" />
  </>
);

const trono = (
  <>
    <path fill="#1f6b3b" d="M-24-78h48v60h-48z" />
    <path fill="#d0c416" d="M-30-88h8v70h-8zM22-88h8v70h-8zM-24-84h48v6h-48zM-4-96h8v12h-8zM-34-36h14v8h-14zM20-36h14v8H20z" />
    <path fill="#857c0a" d="M-24-30h48v12h-48zM-30-18h60v8h-60zM-40-10h80v10h-80z" />
    <path className="anima pisca" fill="#4dff63" d="M-6-68h12v12H-6z" />
  </>
);

// O Doom na janela: um recorte do desenho que já existe (tira de 8 quadros de 168x224), sem alteração.
// (x, y) é o canto da janela; a largura define o tamanho dela.
const janelaDoom = (x: number, y: number, w: number) => {
  const h = (w * 74) / 56, arco = (m: number) => `M${x - m} ${y + h + m}v${-h + w / 2 - m}a${w / 2 + m} ${w / 2 + m} 0 0 1 ${w + 2 * m} 0v${h - w / 2 + m}z`;
  const id = `arco-${x}-${y}`;
  return (
    <g className="doom-janela">
      <path fill="#d0c416" d={arco(4)} />
      <clipPath id={id}><path d={arco(0)} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <svg x={x} y={y} width={w} height={h} viewBox="46 22 76 100" preserveAspectRatio="xMidYMid slice">
          <image className="quadros" href={cenaDoom} width="1344" height="224" style={{ imageRendering: 'pixelated' }} />
        </svg>
      </g>
      <path fill="#35464d" d={`M${x - 8} ${y + h}h${w + 16}v7h${-w - 16}z`} />
    </g>
  );
};

// Castelo Doom: medidas do mapa em pé, com o portão em (180, 168)
const castelo = (
  <g>
    <path fill="#132019" d="M82 176h20v-8h156v8h20v16H82z" />
    {([[98, 84], [232, 84]] as const).map(([x, y]) => (
      <g key={x}>
        <path fill="#27343a" d={`M${x} ${y}h30v88h-30z`} />
        <path fill="#35464d" d={`M${x} ${y}h6v88h-6z`} />
        <path fill="#1f5c35" d={`M${x - 5} ${y}l20-32l20 32z`} />
        <path fill="#d0c416" d={`M${x + 14} ${y - 42}h2v12h-2z`} />
        <path className="anima pisca" style={{ animationDelay: `${x % 3}s` }} fill="#4dff63" d={`M${x + 12} ${y + 14}h7v12h-7zM${x + 12} ${y + 44}h7v12h-7z`} />
      </g>
    ))}
    <path fill="#27343a" d="M128 36h104v136H128z" />
    <path fill="#35464d" d="M128 36h6v136h-6zM126 28h12v8h-12zM150 28h12v8h-12zM198 28h12v8h-12zM222 28h12v8h-12z" />
    <path fill="#1f5c35" d="M156 36l24-30 24 30z" />
    <path fill="#d0c416" d="M179-4h2v12h-2z" />
    <path className="anima pisca" fill="#4dff63" d="M138 60h6v12h-6zM216 60h6v12h-6zM138 98h6v12h-6zM216 98h6v12h-6z" />
    {janelaDoom(152, 54, 56)}
  </g>
);

// ---------- As seis regiões ----------
type Peca = (i: number) => ReactElement;
interface Regiao { ceu: string[]; chao: string; fundo: string; pecas: Peca[][] }

const verde = '#1b4a31', escuro = '#123524';
const REGIOES: Regiao[] = [
  { // aldeias
    ceu: ['#1c2b4a', '#14283d', '#2a2440', '#0f2a30'], chao: '#0c2416', fundo: '#143226',
    pecas: [
      [casa, casa, (i) => pinheiro(verde, i)],
      [() => moinho, casa, (i) => pinheiro(verde, i)],
      [() => tenda('#c0392b'), casa, () => tenda('#1f6b3b'), bandeira],
      [casa, (i) => pinheiro(verde, i), casa, bandeira],
    ],
  },
  { // Bosque de Doom
    ceu: ['#0a1a1c', '#08171f', '#141628', '#0b201c'], chao: '#07150f', fundo: '#0e261c',
    pecas: [
      [(i) => pinheiro(escuro, i), (i) => pinheiro(verde, i)],
      [(i) => pinheiro(escuro, i)],
      [(i) => pinheiro(escuro, i), () => <g />, torreVelha, (i) => pinheiro(escuro, i)],
      [(i) => pinheiro(verde, i), (i) => pinheiro(escuro, i)],
    ],
  },
  { // Cárpatos
    ceu: ['#14283d', '#22344a', '#1d1533', '#0a1830'], chao: '#12201f', fundo: '#10262a',
    pecas: [
      [() => pico('#9fc6c0'), (i) => pinheiro(escuro, i)],
      [() => pico('#eef8f4'), (i) => pinheiro('#2b5548', i), () => pico('#eef8f4')],
      [() => pico('#4dff63'), (i) => pinheiro(escuro, i)],
      [() => pico('#eef8f4'), () => pico('#cfe8d6'), bandeira],
    ],
  },
  { // Doomstadt
    ceu: ['#1d2336', '#2a2440', '#14283d', '#0b1024'], chao: '#14201e', fundo: '#15262a',
    pecas: [
      [(i) => predio(36, i), bandeira, () => muro],
      [(i) => predio(48, i), (i) => predio(34, i), casa],
      [(i) => predio(40, i), bandeira, () => tenda('#1f6b3b'), automatozinho],
      [(i) => predio(56, i), (i) => predio(42, i)],
    ],
  },
  { // muralhas
    ceu: ['#101a2c', '#0f2a30', '#20183a', '#08111f'], chao: '#0f1b18', fundo: '#132019',
    pecas: [
      [() => muro, tocha, () => muro, bandeira],
      [automatozinho, automatozinho, tocha],
      [() => sebe, () => sebe, tocha, (i) => pinheiro(verde, i)],
      [torreVelha, tocha, () => muro],
    ],
  },
  { // dentro do castelo
    ceu: ['#1a1622', '#17130f', '#0d1d1a', '#1c1018'], chao: '#161b1d', fundo: '#20262b',
    pecas: [
      [coluna, bandeira],
      [() => estante, () => estante, tocha],
      [frasco, frasco, coluna],
      [coluna, bandeira, tocha],
    ],
  },
];

// Onde as peças ficam: nas margens, longe da estrada
const VAGAS: [number, number][] = [[30, 214], [326, 222], [24, 322], [338, 340], [28, 428], [336, 440], [52, 500], [300, 498], [116, 514], [250, 514]];
const VAGAS_LARGAS: [number, number][] = [[60, 420], [150, 402], [290, 396], [660, 396], [760, 420], [900, 600], [1220, 450], [1180, 560], [720, 610], [430, 612], [100, 530], [180, 600], [1020, 580], [330, 610]];
const ESTRELAS: [number, number][] = [[40, 30], [96, 14], [150, 44], [232, 20], [276, 54], [338, 76], [58, 78], [322, 110]];

export default function Mapa({ estagio, pontos, largo, magia }: { estagio: number; pontos: [number, number][]; largo: boolean; magia: boolean }) {
  const i = Math.max(0, Math.min(LUGARES.length - 1, estagio));
  const regiao = Math.floor(i / 4), vez = i % 4;
  const r = REGIOES[regiao];
  const dentro = regiao === 5;
  const [w, h] = largo ? [LL, LA] : [L, A];
  const [gx, gy] = pontos[pontos.length - 1];
  const horizonte = largo ? 330 : 150;
  const esc = largo ? 1.6 : 1;
  const inicio = largo ? [-30, 600] : [180, h + 20];
  const estrada = [inicio, ...pontos].map((p) => p.join(' ')).join(' L ');
  const pecas = r.pecas[vez];
  const sx = w / 360; // espalha o céu pela largura

  return (
    <svg className="mapa-fundo" viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" role="img" aria-label="Mapa de Latvéria, com o Doctor Doom na janela do castelo">
      <path fill={r.ceu[vez]} d={`M0 0h${w}v${horizonte}H0z`} />
      {dentro ? (
        // paredes de pedra e janelas em arco
        <g>
          <path stroke="#000" strokeOpacity="0.35" strokeWidth="2" fill="none" d={[1, 2, 3, 4, 5].map((n) => `M0 ${(n * horizonte) / 6}h${w}`).join('')} />
          {[0.16, 0.84].map((f) => (
            <g key={f} transform={`translate(${w * f} ${horizonte - 30}) scale(${esc})`}>
              <path fill="#0a1830" d="M-16 0v-46l8-12h16l8 12V0z" />
              <path fill="#e8e6c4" d="M2-46h8v8H2z" />
              <path fill="#35464d" d="M-2-58h4V0h-4zM-16-30h32v3h-32z" />
            </g>
          ))}
        </g>
      ) : (
        <>
          <g fill="#cfe8d6">
            {ESTRELAS.map(([x, y], n) => <path key={n} className="anima brilha" style={{ animationDelay: `${n * 0.45}s` }} d={`M${x * sx} ${y * (largo ? 1.5 : 1)}h3v3h-3z`} />)}
          </g>
          {/* a lua muda de lugar a cada módulo da região */}
          <g transform={`translate(${w * [0.84, 0.16, 0.74, 0.9][vez]} ${largo ? 120 : 30}) scale(${esc})`}>
            <g className="anima boia">
              <path fill="#e8e6c4" d="M-8-12H8v4h4v4h4V8h-4v4H8v4H-8v-4h-4V8h-4V-4h4v-4h4z" />
              {vez !== 2 && <path fill={r.ceu[vez]} d="M0-12h8v4h4v4h4V6H8V2H4v-6H0z" />}
            </g>
          </g>
          <path fill={r.fundo} transform={`scale(${sx} 1) translate(0 ${horizonte - 150})`} d="M0 151V104l20-16h10l18-20h8l26 30h10l20-18 26 34 24-20h40l26 20 30-44h8l24 30h14l20-22h8l28 34v39z" />
        </>
      )}
      <path fill={r.chao} d={`M0 ${horizonte}h${w}v${h - horizonte}H0z`} />

      {/* água: o rio da ponte e a cachoeira */}
      {(i === 3 || i === 7) && (
        <g transform={largo ? 'translate(330 352)' : 'translate(0 184)'}>
          <path fill="#123a48" d={largo ? 'M0 0h200v12h60v20H0z' : 'M0 0h64v10h24v14H0z'} />
          <path className="anima corre" fill="#4a93a0" d="M8 6h30v3H8zM44 16h22v3H44z" />
          {i === 7 && <g className="anima cai"><path fill="#9fd6dc" d={largo ? 'M70-40h6v34h-6zM88-52h6v30h-6z' : 'M14-30h5v24h-5zM28-38h5v22h-5z'} /></g>}
        </g>
      )}

      {/* o castelo é o fim da estrada e cresce a cada região */}
      {!dentro && <g transform={`translate(${gx} ${gy}) scale(${(largo ? [1.45, 1.6, 1.75, 1.85, 2] : [0.84, 0.89, 0.94, 0.98, 1])[regiao]}) translate(-180 -168)`}>{castelo}</g>}
      {/* dentro dele, o Doom está na sala: na última, no trono */}
      {dentro && (
        <g transform={`translate(${gx} ${gy}) scale(${largo ? 1.8 : 1}) translate(-180 -168)`}>
          {i === 23 && <g transform="translate(180 176) scale(1.7)">{trono}</g>}
          {janelaDoom(152, 56, 56)}
        </g>
      )}
      {/* a magia dele, quando chamado */}
      {magia && (
        <g className="doom-magica" fill="#4dff63">
          {[[-44, -96], [40, -104], [-50, -60], [48, -54], [-32, -124], [30, -128], [0, -140]].map(([dx, dy], n) => <path key={n} className="anima faisca" style={{ animationDelay: `${n * 0.2}s` }} d={`M${gx + dx * (largo ? 1.9 : 1)} ${gy + dy * (largo ? 1.9 : 1)}h6v6h-6z`} />)}
        </g>
      )}

      <path className="mapa-estrada" style={dentro ? { stroke: '#14452a' } : undefined} d={'M' + estrada} />
      <path className="mapa-pedras" style={dentro ? { stroke: '#d0c416' } : undefined} d={'M' + estrada} />

      {(largo ? VAGAS_LARGAS : VAGAS).map(([x, y], n) => (
        <g key={n} transform={`translate(${x} ${y}) scale(${esc})`}>{pecas[n % pecas.length](n * 0.37)}</g>
      ))}

      {/* o que se move no ar */}
      {(i === 5 || i === 18) && <g fill="#e4ff7a">{VAGAS.map(([x, y], n) => <path key={n} className="anima vaga" style={{ animationDelay: `${n * 0.6}s` }} d={`M${x * sx + (n % 2 ? -30 : 30)} ${y * (h / A) - 40}h4v4h-4z`} />)}</g>}
      {(i === 9 || i === 11) && <g fill="#eef8f4">{[...Array(28)].map((_, n) => <path key={n} className="anima neva" style={{ animationDelay: `${-(n % 9) * 0.9}s` }} d={`M${(n * 53) % w} ${(n * 37) % (h - 90)}h3v3h-3z`} />)}</g>}
      {(i === 6 || i === 15 || i === 19) && (
        <g transform={`translate(0 ${largo ? 220 : 96})`}>
          {[0, 1, 2].map((n) => <g key={n} transform={`translate(${w * (0.1 + n * 0.09)} ${n * 18}) scale(${esc})`}><g className="anima voa" style={{ animationDelay: `${n * 1.7}s` }}>{morcego}</g></g>)}
        </g>
      )}
      {(i === 10 || i === 22) && <g fill="#4dff63">{[0, 1, 2, 3, 4, 5].map((n) => <path key={n} className="anima sobe" style={{ animationDelay: `${n * 0.7}s` }} d={`M${gx - 60 + n * 24} ${gy - 20}h5v5h-5z`} />)}</g>}
    </svg>
  );
}
