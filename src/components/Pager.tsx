import { Link } from 'react-router-dom';
import { ORDEM, modulo } from '../lib/ordem';

// Botões "anterior / próximo" no fim de cada módulo
export default function Pager({ num }: { num: string }) {
  const i = ORDEM.indexOf(num);
  const anterior = i > 0 ? modulo(ORDEM[i - 1]) : undefined;
  const proximo = ORDEM[i + 1] ? modulo(ORDEM[i + 1]) : undefined;
  const aoIndice = { rolarPara: 'modulos' };

  return (
    <nav className="pager" aria-label="Navegação entre módulos">
      {anterior ? (
        <Link className="pager-link" to={`/modulo/${anterior.num}`}>
          <small>← Anterior</small>Módulo {anterior.num} — {anterior.titulo}
        </Link>
      ) : (
        <Link className="pager-link" to="/" state={aoIndice}>
          <small>← Voltar</small>Trilhas
        </Link>
      )}
      {proximo ? (
        <Link className="pager-link next" to={`/modulo/${proximo.num}`}>
          <small>Próximo →</small>Módulo {proximo.num} — {proximo.titulo}
        </Link>
      ) : (
        <Link className="pager-link next" to="/" state={aoIndice}>
          <small>Fim →</small>Trilhas
        </Link>
      )}
    </nav>
  );
}
