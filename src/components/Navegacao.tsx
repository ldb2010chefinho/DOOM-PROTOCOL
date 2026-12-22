import { Link, useLocation } from 'react-router-dom';
import { TEM_CONTA, useConta } from '../lib/nuvem';
import { abrirMaquina } from './Maquina';

const TRACOS = {
  inicio: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  trilhas: 'M6 20V9m0 0a3 3 0 100-6 3 3 0 000 6zm0 6h7a5 5 0 005-5m0 0a3 3 0 100-6 3 3 0 000 6z',
  maquina: 'M3 5h18v14H3zM7 10l3 2.5L7 15m6 0h4',
  glossario: 'M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM9 9h6M9 13h6',
  conta: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20c.8-3.6 3.8-5 7.5-5s6.7 1.4 7.5 5',
};

const Icone = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

// Os mesmos destinos no cabeçalho (computador) e na barra de baixo (celular)
export default function Navegacao({ className }: { className: string }) {
  const { pathname } = useLocation();
  const { estado } = useConta();
  const emTrilha = pathname.startsWith('/modulo') || pathname.startsWith('/licao');
  const marca = (ativo: boolean) => ({ className: ativo ? 'active' : '', 'aria-current': ativo ? ('page' as const) : undefined });
  return (
    <nav className={className} aria-label="Principal">
      <Link to="/" {...marca(pathname === '/')}><Icone d={TRACOS.inicio} />Início</Link>
      <Link to="/" state={{ rolarPara: 'modulos' }} {...marca(emTrilha)}><Icone d={TRACOS.trilhas} />Trilhas</Link>
      <button type="button" onClick={abrirMaquina}><Icone d={TRACOS.maquina} />Máquina</button>
      <Link to="/glossario" {...marca(pathname === '/glossario')}><Icone d={TRACOS.glossario} />Glossário</Link>
      {TEM_CONTA && <Link to="/conta" {...marca(pathname === '/conta')}><Icone d={TRACOS.conta} />{estado === 'dentro' ? 'Conta' : 'Entrar'}</Link>}
    </nav>
  );
}
