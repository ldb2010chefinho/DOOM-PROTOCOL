import { NavLink } from 'react-router-dom';
import { TOTAL_MODULOS } from '../data/modulos';
import { TRILHAS } from '../data/trilhas';
import { modulo } from '../lib/ordem';
import Titulo from './Titulo';
import { useProgresso } from '../hooks/useProgresso';
import { IconeCheck } from './Icones';

export default function Sidebar({ aberta }: { aberta: boolean }) {
  const { progresso, aprovados, totalAprovados, concluidos, fracao, salvoVisivel, alternarModulo, resetarTudo } = useProgresso();

  function reset() {
    const ok = window.confirm('Isso vai apagar seu progresso e respostas de quiz salvos neste navegador. Deseja continuar?');
    if (ok) resetarTudo();
  }

  return (
    <aside className={'sidebar' + (aberta ? ' open' : '')} id="sidebar">
      <div className="clearance-panel">
        <div className="clearance-label">Nível de acesso</div>
        <Titulo className="clearance-rank" />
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

      <ul className="sidebar-nav">
        <li>
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>Início</NavLink>
        </li>
      </ul>

      <div className="sidebar-title">Trilhas</div>
      {TRILHAS.map((t) => (
        <div key={t.id}>
          <div className="sidebar-trilha" id={'menu-' + t.id}>{t.nome}</div>
          <ul className="sidebar-nav" aria-labelledby={'menu-' + t.id}>
            {t.modulos.map((num, i) => {
              const m = modulo(num);
              const feito = !!progresso[num];
              return (
                <li key={num} className="sidebar-item">
                  <button
                    type="button"
                    className={'mod-check' + (feito ? ' done' : '')}
                    role="checkbox"
                    aria-checked={feito}
                    aria-label={`Marcar ${m.titulo} como lido`}
                    onClick={() => alternarModulo(num)}
                  >
                    {feito ? <IconeCheck /> : null}
                  </button>
                  <NavLink to={`/modulo/${num}`} className={({ isActive }) => (isActive ? 'active' : '')}>
                    {i + 1} · {m.curto}
                    {aprovados[num] && <span className="selo-aprovado" title="Aprovado no quiz"> ◆</span>}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      <div className="reset-progress-wrap">
        <button className="reset-progress-btn" type="button" onClick={reset}>Resetar progresso</button>
        <div className={'save-indicator' + (salvoVisivel ? ' shown' : '')}>Progresso salvo neste navegador</div>
      </div>
    </aside>
  );
}
