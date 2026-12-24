import { Navigate, Route, Routes } from 'react-router-dom';
import { ProgressoProvider } from './hooks/useProgresso';
import Layout from './components/Layout';
import Home from './pages/Home';
import Trilhas from './pages/Trilhas';
import Perfil from './pages/Perfil';
import Missao from './pages/Missao';
import ModuloPage from './pages/ModuloPage';
import Glossario from './pages/Glossario';
import Licao from './pages/Licao';
import Conta from './pages/Conta';
import { TEM_CONTA, useConta } from './lib/nuvem';

export default function App() {
  // chegou progresso de outro aparelho: remonta tudo com os dados novos
  const { versao } = useConta();
  return (
    <ProgressoProvider key={versao}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="trilhas" element={<Trilhas />} />
          <Route path="missao" element={<Missao />} />
          <Route path="perfil" element={<Perfil />} />
          <Route path="glossario" element={<Glossario />} />
          {TEM_CONTA && <Route path="conta" element={<Conta />} />}
          <Route path="licao/:id" element={<Licao />} />
          <Route path="modulo/:num" element={<ModuloPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </ProgressoProvider>
  );
}
