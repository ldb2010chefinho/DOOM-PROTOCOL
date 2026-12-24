// Ícones de linha (um só traço, herdam a cor do texto)
export function IconeCheck() {
  return (
    <svg className="icone" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8.5l3.2 3.2L13 4.8" />
    </svg>
  );
}

// Ícones em pixel do topo do Início, desenhados aqui
// Braseiro do castelo: o fogo verde fica aceso enquanto a sequência de dias dura
export function IconeChama() {
  return (
    <svg className="pixel chama braseiro" viewBox="0 0 16 18" width="28" height="32" shapeRendering="crispEdges" aria-hidden="true">
      <g className="fogo">
        <path fill="#2f8a4e" d="M7 0h2v2h1v1h1V2h1v3h1v4H3V6h1V4h2V3h1z" />
        <path fill="#4dff63" d="M7 3h2v2h1v1h1v3H5V7h1V5h1z" />
        <path fill="#e6ffe9" d="M7 6h2v3H7z" />
      </g>
      <path fill="#d0c416" d="M1 9h14v2H1z" />
      <path fill="#56707a" d="M2 11h12v1h-1v2h-2v1H5v-1H3v-2H2z" />
      <path fill="#7b969b" d="M3 11h3v2H4v-1H3z" />
      <path fill="#3c515d" d="M7 15h2v1H7zM4 16h8v2H4z" />
      <path fill="#857c0a" d="M3 9h2v1H3zM11 9h2v1h-2z" />
    </svg>
  );
}
export function IconeFranco() {
  return (
    <svg className="pixel" viewBox="0 0 12 12" width="24" height="24" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#8a7f0d" d="M3 0h6v1h2v2h1v6h-1v2H9v1H3v-1H1V9H0V3h1V1h2z" />
      <path fill="#d0c416" d="M3 1h6v1h1v1h1v6h-1v1H9v1H3v-1H2V9H1V3h1V2h1z" />
      <path fill="#5c5408" d="M4 3h4v1H5v1h2v1H5v3H4z" />
      <path fill="#f4e66a" d="M3 1h3v1H3zM2 2h1v2H2z" />
    </svg>
  );
}
