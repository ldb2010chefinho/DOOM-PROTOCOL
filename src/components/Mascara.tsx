import mascara from '../assets/mascara.html?raw';
import mascaraPixel from '../assets/mascara-pixel.html?raw';
import { useEstiloMascara } from '../hooks/useEstiloMascara';

// Define as máscaras do Doom uma única vez (um <symbol> SVG cada).
// Em qualquer lugar do site use <Emblema className="..." />: ele escolhe o estilo salvo.
export default function Mascara() {
  return <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: mascara + mascaraPixel }} />;
}

// Atalho para desenhar a máscara com um tamanho/classe
export function Emblema({ className, mini = false }: { className: string; mini?: boolean }) {
  const estilo = useEstiloMascara();
  const pixel = estilo === 'pixel';
  return (
    <svg className={className} viewBox={pixel ? '0 0 40 48' : '0 0 200 240'} role="img" aria-label="Máscara do Doctor Doom">
      <use href={pixel ? '#doom-mask-pixel' : mini ? '#doom-mask-mini' : '#doom-mask'} />
    </svg>
  );
}
