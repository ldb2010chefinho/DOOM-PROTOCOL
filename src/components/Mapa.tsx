// O mapa de Latvéria: uma pintura por módulo (scripts/cenas.py) e, por cima, o que se mexe
import type { ReactElement } from 'react';
import cenaDoom from '../assets/pixel/cena-doom.png';
import dados from '../assets/pixel/cenario/dados.json';

export const L = 360, A = 700, LL = 1280, LA = 640;

export const LUGARES = [
  'Aldeia do vale', 'Moinho velho', 'Feira da aldeia', 'Ponte do rio Kline',
  'Bosque de Doom', 'Clareira dos vaga-lumes', 'Torre esquecida', 'Cachoeira de Doom',
  'Sopé dos Cárpatos', 'Passo da neve', 'Monte Sorcista', 'Monte Victorum',
  'Portões de Doomstadt', 'Cidade velha', 'Praça de Doomstadt', 'Telhados de Doomstadt',
  'Muralhas do castelo', 'Pátio dos autômatos', 'Jardim real', 'Torre de vigia',
  'Grande salão', 'Biblioteca de feitiçaria', 'Laboratório', 'Sala do trono',
];

type Ponto = [number, number];
// cada pixel das pinturas vale 2 unidades do mapa
const ARTE = import.meta.glob('../assets/pixel/cenario/*.png', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const url = (nome: string) => ARTE[`../assets/pixel/cenario/${nome}.png`];
/** a pintura deitada de um módulo, para as outras páginas */
export const pintura = (i: number) => url(`cena${i}-l`);

/** a mesma curva que o desenho usa (Catmull-Rom), em unidades do mapa */
function curva(pts: number[][]): Ponto[] {
  const p = [pts[0], ...pts, pts[pts.length - 1]];
  const saida: Ponto[] = [];
  for (let i = 1; i < p.length - 2; i++) {
    for (let k = 0; k < 14; k++) {
      const t = k / 14;
      const eixo = (c: number) => 2 * 0.5 * (2 * p[i][c] + (-p[i - 1][c] + p[i + 1][c]) * t + (2 * p[i - 1][c] - 5 * p[i][c] + 4 * p[i + 1][c] - p[i + 2][c]) * t * t + (-p[i - 1][c] + 3 * p[i][c] - 3 * p[i + 1][c] + p[i + 2][c]) * t ** 3);
      saida.push([eixo(0), eixo(1)]);
    }
  }
  const fim = pts[pts.length - 1];
  return [...saida, [fim[0] * 2, fim[1] * 2]];
}

/** As lições ficam espalhadas por igual na estrada; a prova é a porta do castelo, no fim dela */
function marcos(estrada: number[][], total: number): Ponto[] {
  const pts = curva(estrada);
  const soma = [0];
  for (let i = 1; i < pts.length; i++) soma.push(soma[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const fim = soma[soma.length - 1];
  const n = total - 1;
  const licoes = [...Array(n)].map((_, i): Ponto => {
    const alvo = fim * (n === 1 ? 0.45 : 0.27 + (i * 0.58) / (n - 1));
    const [x, y] = pts[Math.max(0, soma.findIndex((v) => v >= alvo))];
    return [Math.round(x), Math.round(y)];
  });
  return [...licoes, pts[pts.length - 1]];
}
export const postos = (total: number) => marcos(dados.estradas.p, total);
export const postosLargos = (total: number) => marcos(dados.estradas.l, total);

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

type Cena = { janela: number[]; casas: number[][]; moinhos: number[][]; lampioes: number[][] };
const morcego = <path fill="#05090a" d="M-10-2h4v-2h3v3h6v-3h3v2h4v4h-3v-2h-3v3h-8v-3h-3v2h-3z" />;
const atraso = (s: number) => ({ animationDelay: `${s}s` });

export default function Mapa({ estagio, largo, magia }: { estagio: number; largo: boolean; magia: boolean }) {
  const i = Math.max(0, Math.min(LUGARES.length - 1, estagio));
  const vez = i % 4;
  const dentro = i >= 20;
  const o = largo ? 'l' : 'p';
  const [w, h] = largo ? [LL, LA] : [L, A];
  const cena = (dados.cenas as Record<string, Cena>)[`${i}-${o}`];
  const [jx, jy, jw] = cena.janela.map((v) => v * 2);
  const pontos: Array<() => ReactElement> = [];

  // vaga-lumes, neve, morcegos ou feitiço: cada lugar tem o seu
  if (i === 5 || i === 18 || i < 4) pontos.push(() => <g key="vagalumes" fill="#e4ff7a">{[...Array(14)].map((_, n) => <path key={n} className="anima vaga" style={atraso(n * 0.5)} d={`M${(n * 97 + 20) % w} ${h * 0.55 + ((n * 61) % (h * 0.4))}h4v4h-4z`} />)}</g>);
  if (i === 8 || i === 9 || i === 10 || i === 11) pontos.push(() => <g key="neve" fill="#eef8f4">{[...Array(largo ? 90 : 46)].map((_, n) => <path key={n} className="anima neva" style={atraso(-(n % 9) * 0.9)} d={`M${(n * 53) % w} ${(n * 37) % (h - 90)}h3v3h-3z`} />)}</g>);
  if (i === 6 || i === 15 || i === 19) pontos.push(() => (
    <g key="morcegos" transform={`translate(0 ${largo ? 210 : 190})`}>
      {[0, 1, 2].map((n) => <g key={n} transform={`translate(${w * (0.1 + n * 0.09)} ${n * 18}) scale(${largo ? 1.6 : 1})`}><g className="anima voa" style={atraso(n * 1.7)}>{morcego}</g></g>)}
    </g>
  ));
  if (i === 22 || i === 23) pontos.push(() => <g key="feitico" fill="#4dff63">{[...Array(8)].map((_, n) => <path key={n} className="anima sobe" style={atraso(n * 0.6)} d={`M${jx - 40 + n * 20} ${jy + 120}h5v5h-5z`} />)}</g>);

  return (
    <svg className="mapa-fundo" viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" role="img" aria-label="Mapa de Latvéria, com o Doctor Doom na janela do castelo">
      <image href={url(`cena${i}-${o}`)} width={w} height={h} />
      {!dentro && (
        <>
          <g fill="#fff">
            {[[40, 30], [96, 14], [150, 44], [232, 20], [276, 54], [338, 76], [58, 78], [322, 110]].map(([x, y], n) => <path key={n} className="anima brilha" style={atraso(n * 0.45)} d={`M${(x * w) / 360} ${y}h3v3h-3z`} />)}
          </g>
          {/* a lua muda de lugar a cada módulo da região */}
          <g transform={`translate(${w * (largo ? [0.62, 0.22, 0.56, 0.3] : [0.86, 0.14, 0.84, 0.16])[vez]} ${largo ? 150 : 250})`}>
            <image className="anima boia" href={url(vez === 2 ? 'lua-cheia' : 'lua')} x="-36" y="-36" width="72" height="72" />
          </g>
          {[0, 1].map((n) => <g key={n} transform={`translate(${w * (0.2 + n * 0.55)} ${(largo ? 130 : 150) + n * 50})`}><image className="anima nuvem" style={atraso(-n * 17)} href={url('nuvem')} x="-64" y="-24" width="128" height="48" /></g>)}
        </>
      )}
      {cena.moinhos.map(([x, y, e], n) => <image key={n} className="anima gira" style={atraso(-n)} href={url('pas')} x={x * 2 - 47 * e} y={y * 2 - 47 * e} width={94 * e} height={94 * e} />)}
      {cena.casas.map(([x, y], n) => <path key={n} className="anima fumaca" style={atraso(n * 0.8)} fill="#b6c4c6" fillOpacity="0.55" d={`M${x * 2} ${y * 2 - 8}h8v8h-8z`} />)}
      {cena.lampioes.map(([x, y], n) => <circle key={n} className="anima pisca brilho" style={atraso(n * 0.4)} cx={x * 2} cy={y * 2} r="11" />)}
      {/* o rio e a cachoeira correndo */}
      {(i === 3 || i === 7) && <g fill="#cfefff">{[...Array(10)].map((_, n) => <path key={n} className={'anima ' + (i === 3 ? 'corre' : 'cai')} style={atraso(n * 0.3)} d={i === 3 ? `M${(n * w) / 10} ${(largo ? 334 : 322) + (n % 3) * 6}h16v3h-16z` : `M${(largo ? 424 : 20) + (n % 4) * 8} ${(largo ? 220 : 212) + n * 7}h3v12h-3z`} />)}</g>}

      {janelaDoom(jx, jy, jw, false)}
      {magia && (
        <g className="doom-magica" fill="#4dff63">
          {[[-30, 20], [jw + 22, 14], [-40, 52], [jw + 34, 60], [-16, -16], [jw + 10, -20], [jw / 2, -34]].map(([dx, dy], n) => <path key={n} className="anima faisca" style={atraso(n * 0.2)} d={`M${jx + dx} ${jy + dy}h6v6h-6z`} />)}
        </g>
      )}
      {pontos.map((f) => f())}
    </svg>
  );
}
