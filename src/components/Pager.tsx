import { Link } from 'react-router-dom';
import { MODULOS } from '../data/modulos';

// Botões "anterior / próximo" no fim de cada módulo
export default function Pager({ num }: { num: string }) {
  const i = MODULOS.findIndex((m) => m.num === num);
  const anterior = MODULOS[i - 1];
  const proximo = MODULOS[i + 1];
  const aoIndice = { rolarPara: 'modulos' };

  return (
    <nav className="pager" aria-label="Navegação entre módulos">
      {anterior ? (
        <Link className="pager-link" to={`/modulo/${anterior.num}`}>
          <small>← Anterior</small>Módulo {anterior.num} — {anterior.titulo}
        </Link>
      ) : (
        <Link className="pager-link" to="/" state={aoIndice}>
          <small>← Voltar</small>Índice de protocolos
        </Link>
      )}
      {proximo ? (
        <Link className="pager-link next" to={`/modulo/${proximo.num}`}>
          <small>Próximo →</small>Módulo {proximo.num} — {proximo.titulo}
        </Link>
      ) : (
        <Link className="pager-link next" to="/" state={aoIndice}>
          <small>Fim →</small>Índice de protocolos
        </Link>
      )}
    </nav>
  );
}
