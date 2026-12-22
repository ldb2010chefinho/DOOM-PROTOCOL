import { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import BackToTop from './BackToTop';
import Celebracao from './Celebracao';
import Busca from './Busca';
import Maquina from './Maquina';
import AparicaoDoom from './AparicaoDoom';

export default function Layout() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [buscaAberta, setBuscaAberta] = useState(false);
  const location = useLocation();

  // Ao trocar de página: fecha o menu (celular) e volta ao topo,
  // a menos que a navegação peça para rolar até um ponto específico.
  useEffect(() => {
    setMenuAberto(false);
    const state = location.state as { rolarPara?: string; card?: number } | null;
    if (!state?.rolarPara && state?.card === undefined) window.scrollTo({ top: 0 });
  }, [location.key, location.state]);

  // Atalho Ctrl+K / Cmd+K
  useEffect(() => {
    const aoApertar = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setBuscaAberta((aberta) => !aberta);
      }
    };
    document.addEventListener('keydown', aoApertar);
    return () => document.removeEventListener('keydown', aoApertar);
  }, []);

  const fecharBusca = useCallback(() => setBuscaAberta(false), []);

  return (
    <>
      <Header
        menuAberto={menuAberto}
        onAlternarMenu={() => setMenuAberto((v) => !v)}
        onAbrirBusca={() => setBuscaAberta(true)}
      />
      <div className={'container' + (location.pathname === '/' ? ' sem-lateral' : '')}>
        {/* O overlay fica DENTRO do container: ali ele empilha abaixo da sidebar.
            Fora, o z-index do container o deixava por cima do menu e bloqueava os cliques. */}
        <div className={'sidebar-overlay' + (menuAberto ? ' open' : '')} onClick={() => setMenuAberto(false)} />
        <Sidebar aberta={menuAberto} />
        <main>
          <Outlet />
          <Footer />
        </main>
      </div>

      <Celebracao />
      <Busca aberta={buscaAberta} onFechar={fecharBusca} />
      <BackToTop />
      <Maquina />
      <AparicaoDoom />
    </>
  );
}
