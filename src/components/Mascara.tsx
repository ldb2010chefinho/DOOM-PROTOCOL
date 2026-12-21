import mascara from '../assets/mascara.html?raw';

// Define a máscara do Doom uma única vez (um <symbol> SVG).
// Em qualquer lugar do site: <svg viewBox="0 0 200 240"><use href="#doom-mask" /></svg>
export default function Mascara() {
  return <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: mascara }} />;
}

// Atalho para desenhar a máscara com um tamanho/classe
export function Emblema({ className, mini = false }: { className: string; mini?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 200 240" role="img" aria-label="Máscara do Doctor Doom">
      <use href={mini ? '#doom-mask-mini' : '#doom-mask'} />
    </svg>
  );
}
