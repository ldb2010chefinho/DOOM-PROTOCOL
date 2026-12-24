import type { ReactElement } from 'react';
import cenaDoom from '../assets/pixel/cena-doom.png';
import automatoPng from '../assets/pixel/automato.png';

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
const PORTAO: [number, number] = [180, 206];
const PORTAO_LARGO: [number, number] = [1010, 424];

/** Onde cada marco fica: as lições sobem em zigue-zague e a prova é o portão, no fim da estrada */
export function postos(total: number): [number, number][] {
  const n = total - 1;
  const lados = [104, 254, 140, 270, 96, 230];
  return [...Array(n)].map((_, i): [number, number] => [lados[i % lados.length], n === 1 ? 350 : Math.round(448 - (i * 176) / (n - 1))]).concat([PORTAO]);
}

/** No computador o mapa é deitado: a estrada vai da esquerda para a direita */
export function postosLargos(total: number): [number, number][] {
  const n = total - 1;
  return [...Array(n)].map((_, i): [number, number] => [n === 1 ? 520 : Math.round(230 + (i * 550) / (n - 1)), i % 2 ? 486 : 566]).concat([PORTAO_LARGO]);
}

// Os desenhos saem de scripts/cenario.py; cada pixel deles vale 2 unidades do mapa
const ARTE = import.meta.glob('../assets/pixel/cenario/*.png', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const url = (nome: string) => ARTE[`../assets/pixel/cenario/${nome}.png`];
const TAMANHOS: Record<string, [number, number]> = {
  pinheiro: [23, 36], 'pinheiro-escuro': [23, 36], 'pinheiro-neve': [23, 36], casa: [44, 36], 'casa-verde': [44, 36], moinho: [40, 48], pas: [47, 47],
  tenda: [36, 28], 'tenda-verde': [36, 28], ruina: [30, 50], pico: [53, 36], predio0: [32, 62], predio1: [32, 62], muro: [48, 30], coluna: [24, 68],
  estante: [40, 50], bancada: [40, 38], sebe: [40, 23], trono: [72, 84], lua: [36, 36], 'lua-cheia': [36, 36], nuvem: [64, 24], castelo: [170, 112],
};
/** um desenho com o pé (meio da base) em (x, y) */
const desenho = (nome: string, x = 0, y = 0, classe?: string, atraso = 0) => {
  const [w, h] = TAMANHOS[nome];
  return <image href={url(nome)} x={x - w} y={y - h * 2} width={w * 2} height={h * 2} className={classe} style={classe ? { animationDelay: `${atraso}s` } : undefined} />;
};

// ---------- Peças: cada uma tem o pé no ponto (0, 0) ----------
const janela = (x: number, y: number, a = 0) => <path className="anima pisca" style={{ animationDelay: `${a}s` }} fill="#fff6a0" d={`M${x} ${y}h10v10h-10z`} />;

const casa = (nome: string) => (a: number) => (
  <>
    {desenho(nome)}
    <path className="anima fumaca" style={{ animationDelay: `${a}s` }} fill="#8d9a96" fillOpacity="0.7" d="M14-72h8v8h-8z" />
    {janela(-26, -16, a)}
  </>
);
const pinheiro = (nome: string) => (a: number) => desenho(nome, 0, 0, 'anima balanca', a);
const moinho = () => (
  <>
    {desenho('moinho')}
    <image className="anima gira" href={url('pas')} x="-47" y="-111" width="94" height="94" />
  </>
);
const fixo = (nome: string) => () => desenho(nome);

const morcego = <path fill="#05090a" d="M-10-2h4v-2h3v3h6v-3h3v2h4v4h-3v-2h-3v3h-8v-3h-3v2h-3z" />;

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

// o mesmo guardião, menor: um quadro da tira de 8 (89x183)
const automatozinho = (a: number) => (
  <g className="anima marcha" style={{ animationDelay: `${a}s` }}>
    <svg x="-22" y="-90" width="44" height="90" viewBox="0 0 89 183"><image href={automatoPng} width="712" height="183" /></svg>
  </g>
);

// O Doom na janela: um recorte do desenho que já existe (tira de 8 quadros de 168x224), sem alteração.
// (x, y) é o canto da janela; a largura define o tamanho dela.
const janelaDoom = (x: number, y: number, w: number, moldura = true) => {
  const h = (w * 74) / 56, arco = (m: number) => `M${x - m} ${y + h + m}v${-h + w / 2 - m}a${w / 2 + m} ${w / 2 + m} 0 0 1 ${w + 2 * m} 0v${h - w / 2 + m}z`;
  const id = `arco-${x}-${y}`;
  return (
    <g className="doom-janela">
      {moldura && <path fill="#d0c416" d={arco(4)} />}
      <clipPath id={id}><path d={arco(0)} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <svg x={x} y={y} width={w} height={h} viewBox="46 22 76 100" preserveAspectRatio="xMidYMid slice">
          <image className="quadros" href={cenaDoom} width="1344" height="224" style={{ imageRendering: 'pixelated' }} />
        </svg>
      </g>
      {moldura && <path fill="#56707a" d={`M${x - 8} ${y + h}h${w + 16}v7h${-w - 16}z`} />}
    </g>
  );
};

// Castelo Doom: (0, 0) é a porta, que fica logo acima do marco da prova
const castelo = (
  <g>
    <image href={url('castelo')} x="-170" y="-198" width="340" height="224" />
    {janelaDoom(-28, -136, 56, false)}
    {/* brilho das janelas e das tochas do portão */}
    {[[-122, -96], [122, -96], [-122, -68], [122, -68], [-90, -48], [90, -48]].map(([x, y], n) => <circle key={n} className="anima pisca brilho" style={{ animationDelay: `${n * 0.6}s` }} cx={x} cy={y} r="11" />)}
    {[-40, 40].map((x, n) => <g key={x} transform={`translate(${x} -4)`}><circle className="anima pisca brilho" cy="-26" r="16" />{tocha(n * 0.3)}</g>)}
  </g>
);

// ---------- As seis regiões ----------
type Peca = (i: number) => ReactElement;
const pin = pinheiro('pinheiro'), escuro = pinheiro('pinheiro-escuro'), nevado = pinheiro('pinheiro-neve');
const vila = casa('casa'), vilaVerde = casa('casa-verde');
const REGIOES: Peca[][][] = [
  [[vila, vilaVerde, pin], [moinho, vila, pin], [fixo('tenda'), vilaVerde, fixo('tenda-verde'), bandeira], [vila, pin, vilaVerde, bandeira]], // aldeias
  [[escuro, pin], [escuro], [escuro, fixo('ruina'), escuro, pin], [pin, escuro]], // Bosque de Doom
  [[fixo('pico'), escuro], [fixo('pico'), nevado, fixo('pico')], [fixo('pico'), escuro, nevado], [fixo('pico'), fixo('pico'), bandeira]], // Cárpatos
  [[fixo('predio0'), bandeira, fixo('muro')], [fixo('predio1'), fixo('predio0'), vilaVerde], [fixo('predio0'), bandeira, fixo('tenda-verde'), automatozinho], [fixo('predio1'), fixo('predio0')]], // Doomstadt
  [[fixo('muro'), tocha, fixo('muro'), bandeira], [automatozinho, automatozinho, tocha], [fixo('sebe'), fixo('sebe'), tocha, pin], [fixo('ruina'), tocha, fixo('muro')]], // muralhas
  [[fixo('coluna'), bandeira], [fixo('estante'), fixo('estante'), tocha], [fixo('bancada'), fixo('bancada'), fixo('coluna')], [fixo('coluna'), bandeira, tocha]], // dentro do castelo
];
// tom do céu de cada módulo da região
const TONS = ['transparent', '#5a1a7a', '#0a6a4a', '#000018'];

// Onde as peças ficam: nas margens, longe da estrada
const VAGAS: [number, number][] = [[30, 272], [332, 280], [24, 340], [338, 354], [28, 414], [336, 424], [30, 496], [332, 500]];
const VAGAS_LARGAS: [number, number][] = [[60, 420], [160, 404], [300, 396], [430, 408], [570, 400], [690, 414], [1224, 500], [1180, 600], [1060, 590], [900, 640], [430, 640], [80, 520]];

export default function Mapa({ estagio, pontos, largo, magia }: { estagio: number; pontos: [number, number][]; largo: boolean; magia: boolean }) {
  const i = Math.max(0, Math.min(LUGARES.length - 1, estagio));
  const regiao = Math.floor(i / 4), vez = i % 4;
  const dentro = regiao === 5;
  const [w, h] = largo ? [LL, LA] : [L, A];
  const [gx, gy] = pontos[pontos.length - 1];
  const horizonte = largo ? 330 : 172;
  const inicio = largo ? [-30, 620] : [180, h + 20];
  const estrada = 'M' + [inicio, ...pontos].map((p) => p.join(' ')).join(' L ');
  const pecas = REGIOES[regiao][vez];
  const lua = vez === 2 ? 'lua-cheia' : 'lua';
  const escala = (largo ? [1.2, 1.3, 1.38, 1.46, 1.56] : [0.88, 0.91, 0.94, 0.97, 1])[regiao];
  const vagas = (largo ? VAGAS_LARGAS : VAGAS).map((v, n) => ({ v, n })).sort((a, b) => a.v[1] - b.v[1]); // as de trás primeiro

  return (
    <svg className="mapa-fundo" viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" role="img" aria-label="Mapa de Latvéria, com o Doctor Doom na janela do castelo">
      <image href={url(`fundo${regiao}-${largo ? 'l' : 'p'}`)} width={w} height={h} preserveAspectRatio="none" />
      <path fill={TONS[vez]} fillOpacity="0.16" d={`M0 0h${w}v${horizonte - (largo ? 80 : 50)}H0z`} />
      {!dentro && (
        <>
          <g fill="#fff">
            {[[40, 30], [96, 14], [150, 44], [232, 20], [276, 54], [338, 76], [58, 78], [322, 110]].map(([x, y], n) => <path key={n} className="anima brilha" style={{ animationDelay: `${n * 0.45}s` }} d={`M${(x * w) / 360} ${y * (largo ? 1.5 : 1)}h3v3h-3z`} />)}
          </g>
          {/* a lua muda de lugar a cada módulo da região */}
          <g transform={`translate(${w * (largo ? [0.64, 0.24, 0.57, 0.3] : [0.9, 0.1, 0.86, 0.12])[vez]} ${largo ? 210 : 70})`}><g className="anima boia">{desenho(lua)}</g></g>
          {[0, 1, 2].map((n) => <g key={n} transform={`translate(${w * (0.18 + n * 0.32)} ${(largo ? 140 : 40) + n * 34})`}><image className="anima nuvem" style={{ animationDelay: `${-n * 17}s` }} href={url('nuvem')} x="-64" y="-24" width="128" height="48" /></g>)}
        </>
      )}

      {/* água: o rio da ponte e a cachoeira */}
      {(i === 3 || i === 7) && (
        <g transform={largo ? 'translate(330 372)' : 'translate(0 216)'}>
          <path fill="#123a5a" d={largo ? 'M0 0h200v12h60v22H0z' : 'M0 0h64v12h24v16H0z'} />
          <path className="anima corre" fill="#7fc0d8" d="M8 6h30v3H8zM44 18h22v3H44z" />
          {i === 7 && <path className="anima cai" fill="#bfe8f0" d={largo ? 'M70-44h8v40h-8zM90-56h8v34h-8z' : 'M14-34h6v30h-6zM30-44h6v28h-6z'} />}
        </g>
      )}

      {!dentro && <g transform={`translate(${gx} ${gy - 8}) scale(${escala})`}>{castelo}</g>}
      {/* dentro dele, o Doom está na sala: na última, no trono */}
      {dentro && (
        <g transform={`translate(${gx} ${gy - 8}) scale(${largo ? 1.6 : 1})`}>
          {i === 23 ? (
            <g>
              <image href={url('trono')} x="-90" y="-196" width="180" height="210" />
              {janelaDoom(-37, -150, 74, false)}
            </g>
          ) : (
            <>
              <path fill="#3c515d" d="M-48 20v-126a48 48 0 0 1 96 0v126z" />
              <path fill="#141c24" d="M-40 20v-126a40 40 0 0 1 80 0v126z" />
              {janelaDoom(-28, -128, 56)}
              <path fill="#56707a" d="M-56 8h112v8H-56zM-64 16h128v8H-64z" />
            </>
          )}
          {[-70, 70].map((x, n) => <g key={x} transform={`translate(${x} ${i === 23 ? -20 : -40}) scale(1.6)`}><circle className="anima pisca brilho" cy="-26" r="14" />{tocha(n * 0.3)}</g>)}
        </g>
      )}
      {/* a magia dele, quando chamado */}
      {magia && (
        <g className="doom-magica" fill="#4dff63">
          {[[-44, -96], [40, -104], [-50, -60], [48, -54], [-32, -150], [30, -158], [0, -176]].map(([dx, dy], n) => <path key={n} className="anima faisca" style={{ animationDelay: `${n * 0.2}s` }} d={`M${gx + dx * (largo ? 1.6 : 1)} ${gy + dy * (largo ? 1.6 : 1)}h6v6h-6z`} />)}
        </g>
      )}

      <path className="mapa-borda" d={estrada} />
      <path className="mapa-estrada" style={dentro ? { stroke: '#1f6b3b' } : undefined} d={estrada} />
      <path className="mapa-pedras" style={dentro ? { stroke: '#d0c416' } : undefined} d={estrada} />

      {vagas.map(({ v: [x, y], n }) => (
        <g key={n} transform={`translate(${x} ${y})`}>{pecas[n % pecas.length](n * 0.37)}</g>
      ))}

      {/* o que se move no ar */}
      {(i === 5 || i === 18) && <g fill="#e4ff7a">{VAGAS.map(([x, y], n) => <path key={n} className="anima vaga" style={{ animationDelay: `${n * 0.6}s` }} d={`M${(x * w) / 360 + (n % 2 ? -30 : 30)} ${y * (h / A) - 40}h4v4h-4z`} />)}</g>}
      {(i === 9 || i === 11) && <g fill="#eef8f4">{[...Array(36)].map((_, n) => <path key={n} className="anima neva" style={{ animationDelay: `${-(n % 9) * 0.9}s` }} d={`M${(n * 53) % w} ${(n * 37) % (h - 90)}h3v3h-3z`} />)}</g>}
      {(i === 6 || i === 15 || i === 19) && (
        <g transform={`translate(0 ${largo ? 220 : 110})`}>
          {[0, 1, 2].map((n) => <g key={n} transform={`translate(${w * (0.1 + n * 0.09)} ${n * 18}) scale(${largo ? 1.6 : 1})`}><g className="anima voa" style={{ animationDelay: `${n * 1.7}s` }}>{morcego}</g></g>)}
        </g>
      )}
      {(i === 10 || i === 22) && <g fill="#4dff63">{[0, 1, 2, 3, 4, 5].map((n) => <path key={n} className="anima sobe" style={{ animationDelay: `${n * 0.7}s` }} d={`M${gx - 60 + n * 24} ${gy - 20}h5v5h-5z`} />)}</g>}
    </svg>
  );
}
