import { TOTAL_MODULOS } from '../data/modulos';
import { useProgresso } from '../hooks/useProgresso';

export default function Celebracao() {
  const { celebrando, fecharCelebracao } = useProgresso();
  return (
    <div className={'celebration-banner' + (celebrando ? ' shown' : '')} role="status">
      <span className="celebration-banner-icon">🏆</span>
      <div className="celebration-banner-text">
        <strong>O REINO O RECONHECE</strong>
        Todos os {TOTAL_MODULOS} módulos concluídos. Título concedido: MESTRE DE LATVÉRIA.
      </div>
      <button className="celebration-close" aria-label="Fechar" onClick={fecharCelebracao}>✕</button>
    </div>
  );
}
