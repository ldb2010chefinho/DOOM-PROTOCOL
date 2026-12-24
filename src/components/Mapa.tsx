// Latvéria em pixel, desenhada aqui: céu, montanhas, o castelo, a floresta, a vila e a estrada
export const L = 360, A = 516;
export const PORTAO: [number, number] = [180, 168];

/** Onde cada marco fica: as lições sobem em zigue-zague e a prova é o portão do castelo */
export function postos(total: number): [number, number][] {
  const n = total - 1;
  const lados = [104, 254, 140, 270, 96, 230];
  return [...Array(n)].map((_, i): [number, number] => [lados[i % lados.length], n === 1 ? 340 : Math.round(432 - (i * 198) / (n - 1))]).concat([PORTAO]);
}

const pinheiro = (x: number, y: number) => <path key={x + ',' + y} d={`M${x} ${y}h4v6h4v6h4v6h4v6h-12v8h-4v-8h-12v-6h4v-6h4v-6h4z`} />;
const casa = (x: number, y: number) => (
  <g key={x}>
    <path fill="#1b2a22" d={`M${x} ${y}h36v22h-36z`} />
    <path fill="#5a1f1c" d={`M${x - 3} ${y}h42v-4h-6v-4h-6v-4h-6v-4h-6v4h-6v4h-6v4h-6z`} />
    <path fill="#f4e66a" d={`M${x + 6} ${y + 6}h7v7h-7zM${x + 23} ${y + 6}h7v7h-7z`} />
  </g>
);
// torre com telhado em ponta e uma janela verde
const torre = (x: number, y: number, w: number, h: number) => (
  <g key={x}>
    <path fill="#27343a" d={`M${x} ${y}h${w}v${h}h${-w}z`} />
    <path fill="#35464d" d={`M${x} ${y}h5v${h}h-5z`} />
    <path fill="#1f5c35" d={`M${x - 4} ${y}l${w / 2 + 4} -26l${w / 2 + 4} 26z`} />
    <path fill="#d0c416" d={`M${x + w / 2 - 1} ${y - 34}h2v10h-2z`} />
    <path fill="#4dff63" d={`M${x + w / 2 - 3} ${y + 10}h6v10h-6z`} />
  </g>
);

export default function Mapa({ pontos }: { pontos: [number, number][] }) {
  // a estrada começa fora da tela e passa por todos os marcos até o portão
  const estrada = [[180, A + 20], ...pontos].map((p) => p.join(' ')).join(' L ');
  return (
    <svg className="mapa-fundo" viewBox={`0 0 ${L} ${A}`} shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#0a1a1c" d="M0 0h360v150H0z" />
      <path fill="#07150f" d="M0 150h360v366H0z" />
      <path fill="#e8e6c4" d="M302 22h16v4h4v4h4v16h-4v4h-4v4h-16v-4h-4v-4h-4V30h4v-4h4z" />
      <path fill="#0a1a1c" d="M310 22h8v4h4v4h4v10h-8v-4h-4v-6h-4z" />
      <path fill="#cfe8d6" d="M22 30h3v3h-3zM70 14h2v2h-2zM112 40h2v2h-2zM250 18h3v3h-3zM342 76h2v2h-2zM48 78h2v2h-2z" />
      <path fill="#10262a" d="M0 150V104l20-16h10l18-20h8l26 30h10l20-18 26 34 24-20h40l26 20 30-44h8l24 30h14l20-22h8l28 34v38z" />
      <path fill="#1d383c" d="M48 68h8l10 12h-6l-6-6-4 6-10 0zM258 70h8l10 12h-6l-6-6-5 6-9 0z" />
      {/* Castelo Doom */}
      <path fill="#132019" d="M92 176h20v-8h136v8h20v16H92z" />
      {torre(112, 92, 26, 80)}
      {torre(222, 92, 26, 80)}
      {torre(160, 62, 40, 70)}
      <path fill="#27343a" d="M136 116h88v56h-88z" />
      <path fill="#35464d" d="M136 108h10v8h-10zM156 108h10v8h-10zM194 108h10v8h-10zM214 108h10v8h-10z" />
      <path fill="#4dff63" d="M148 128h6v10h-6zM206 128h6v10h-6z" />
      <path fill="#1f5c35" d="M167 100h26v30l-13-7-13 7z" />
      <path fill="#d0c416" d="M177 106h6v10h-6z" />
      <path className="mapa-estrada" d={'M' + estrada} />
      <path className="mapa-pedras" d={'M' + estrada} />
      <g fill="#123524">
        {[[20, 196], [52, 214], [322, 190], [296, 220], [340, 236], [18, 300], [40, 326], [336, 330], [318, 368], [22, 420], [342, 420], [30, 428]].map(([x, y]) => pinheiro(x, y))}
      </g>
      {casa(26, 470)}{casa(76, 486)}{casa(262, 480)}{casa(312, 462)}
    </svg>
  );
}
