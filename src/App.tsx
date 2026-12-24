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

export default function App() {
  return (
    <ProgressoProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="trilhas" element={<Trilhas />} />
          <Route path="missao" element={<Missao />} />
          <Route path="perfil" element={<Perfil />} />
          <Route path="glossario" element={<Glossario />} />
          <Route path="licao/:id" element={<Licao />} />
          <Route path="modulo/:num" element={<ModuloPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </ProgressoProvider>
  );
}
