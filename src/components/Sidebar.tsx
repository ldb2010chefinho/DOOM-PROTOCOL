import { NavLink } from 'react-router-dom';
import { MODULOS, TOTAL_MODULOS } from '../data/modulos';
import { useProgresso } from '../hooks/useProgresso';
import { IconeCheck } from './Icones';

export default function Sidebar({ aberta }: { aberta: boolean }) {
  const { progresso, aprovados, totalAprovados, concluidos, fracao, rank, salvoVisivel, alternarModulo, resetarTudo } = useProgresso();

  function reset() {
    const ok = window.confirm('Isso vai apagar seu progresso e respostas de quiz salvos neste navegador. Deseja continuar?');
    if (ok) resetarTudo();
  }

  return (
    <aside className={'sidebar' + (aberta ? ' open' : '')} id="sidebar">
      <div className="clearance-panel">
        <div className="clearance-label">Nível de acesso</div>
        <div className="clearance-rank">{rank.label}</div>
      </div>

      <div className="overall-progress">
        <div className="overall-progress-label">
          <span>Módulos lidos</span>
          <span>{concluidos}/{TOTAL_MODULOS}</span>
        </div>
        <div className="progress-wrap">
          <div className="progress-fill" style={{ width: fracao * 100 + '%' }} />
        </div>
        <div className="aprovados-label">
          <span>Aprovados no quiz</span>
          <span>{totalAprovados}/{TOTAL_MODULOS}</span>
        </div>
      </div>

      <div className="sidebar-title">Índice de acesso</div>
      <ul className="sidebar-nav">
        <li>
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>Terminal Central</NavLink>
        </li>
        {MODULOS.map((m) => {
          const feito = !!progresso[m.num];
          return (
            <li key={m.num}>
              <NavLink to={`/modulo/${m.num}`} className={({ isActive }) => (isActive ? 'active' : '')}>
                <span
                  className={'mod-check' + (feito ? ' done' : '')}
                  role="checkbox"
                  aria-checked={feito}
                  aria-label={`Marcar Módulo ${m.num} como lido`}
                  tabIndex={0}
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); alternarModulo(m.num); }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault(); e.stopPropagation(); alternarModulo(m.num);
                    }
                  }}
                >
                  {feito ? <IconeCheck /> : null}
                </span>{' '}
                Módulo {m.num} {aprovados[m.num] && <span className="selo-aprovado" title="Aprovado no quiz">◆</span>}<span className="mod-number">{m.rotulo}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>

      <div className="reset-progress-wrap">
        <button className="reset-progress-btn" type="button" onClick={reset}>Resetar progresso</button>
        <div className={'save-indicator' + (salvoVisivel ? ' shown' : '')}>Progresso salvo neste navegador</div>
      </div>
    </aside>
  );
}
