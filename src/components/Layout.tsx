import { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Navegacao from './Navegacao';
import Sidebar from './Sidebar';
import Footer from './Footer';
import BackToTop from './BackToTop';
import Busca from './Busca';
import Maquina from './Maquina';

// telas do app, sem a lista lateral de módulos (que serve para navegar dentro do curso)
const TELAS = ['/', '/trilhas', '/missao', '/perfil', '/conta'];

export default function Layout() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [buscaAberta, setBuscaAberta] = useState(false);
  const location = useLocation();
  const emTela = TELAS.includes(location.pathname);
  const estudando = /^\/(licao|modulo)\//.test(location.pathname); // no celular, os botões da lição ficam no lugar da barra

  // Ao trocar de página: fecha o menu (celular) e volta ao topo,
  // a menos que a busca peça para abrir em um cartão específico.
  useEffect(() => {
    setMenuAberto(false);
    const state = location.state as { card?: number } | null;
    if (state?.card === undefined) window.scrollTo({ top: 0 });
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
      <div className={'container' + (emTela ? ' sem-lateral' : '') + (estudando ? ' estudando' : '')}>
        {/* O overlay fica DENTRO do container: ali ele empilha abaixo da sidebar.
            Fora, o z-index do container o deixava por cima do menu e bloqueava os cliques. */}
        <div className={'sidebar-overlay' + (menuAberto ? ' open' : '')} onClick={() => setMenuAberto(false)} />
        <Sidebar aberta={menuAberto} />
        <main>
          <Outlet />
          <Footer curto={emTela || estudando} />
        </main>
      </div>

      <Busca aberta={buscaAberta} onFechar={fecharBusca} />
      {!menuAberto && <Navegacao className={'barra-baixo' + (estudando ? ' escondida' : '')} />}
      <BackToTop />
      <Maquina />
    </>
  );
}
