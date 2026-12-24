import { Link } from 'react-router-dom';
import { feito, modulo, passosDe, type Passo } from '../lib/ordem';
import { useProgresso } from '../hooks/useProgresso';

// As lições de um módulo, em ordem, com o passo atual marcado
export default function Caminho({ num, atual }: { num: string; atual?: Passo }) {
  const { aprovados, licoes } = useProgresso();
  return (
    <ol className="caminho" aria-label={`Lições de ${modulo(num).titulo}`}>
      {passosDe(num).map((passo) => {
        const pronto = feito(passo, aprovados, licoes);
        const agora = passo.id === atual?.id;
        return (
          <li key={passo.id} className={pronto ? 'feita' : agora ? 'atual' : ''}>
            <Link to={passo.rota} aria-current={agora ? 'step' : undefined}>
              <i aria-hidden="true">{pronto ? '◆' : agora ? '▶' : '◇'}</i>
              {passo.titulo}
              <span className="sr-only">{pronto ? ' (feita)' : agora ? ' (atual)' : ''}</span>
            </Link>
          </li>
        );
      })}
      <li><Link to={`/modulo/${num}`}><i aria-hidden="true">≡</i>Ler o módulo completo</Link></li>
    </ol>
  );
}
