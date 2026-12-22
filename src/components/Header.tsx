import { Link } from 'react-router-dom';
import { useProgresso } from '../hooks/useProgresso';
import { LogoAlternada } from './Arte';
import { abrirMaquina } from './Maquina';

interface Props {
  menuAberto: boolean;
  onAlternarMenu: () => void;
  onAbrirBusca: () => void;
}

export default function Header({ menuAberto, onAlternarMenu, onAbrirBusca }: Props) {
  const { rank, animarRank } = useProgresso();

  return (
    <header>
      <div className="header-left">
        <button
          className="menu-toggle"
          aria-label="Abrir menu de módulos"
          aria-expanded={menuAberto}
          onClick={onAlternarMenu}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <div className="logo">
          <LogoAlternada />
          <Link to="/" className="logo-link">DOOM PROTOCOL</Link>
        </div>
      </div>

      <ul className="nav-links">
        <li><Link to="/" state={{ rolarPara: 'modulos' }}>Trilhas</Link></li>
        <li><button type="button" onClick={abrirMaquina}>Máquina</button></li>
        <li><Link to="/glossario">Glossário</Link></li>
      </ul>

      <div className="header-right">
        <button className="search-trigger" aria-label="Buscar conteúdo (Ctrl+K)" onClick={onAbrirBusca}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <span className="search-trigger-label">Buscar</span>
          <kbd>Ctrl K</kbd>
        </button>
        <div key={rank.label} className={'status-badge' + (animarRank ? ' rank-updated' : '')}>
          Nível: {rank.label}
        </div>
      </div>
    </header>
  );
}
