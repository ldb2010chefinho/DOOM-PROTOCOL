import { Navigate, Route, Routes } from 'react-router-dom';
import { ProgressoProvider } from './hooks/useProgresso';
import Layout from './components/Layout';
import Home from './pages/Home';
import ModuloPage from './pages/ModuloPage';

export default function App() {
  return (
    <ProgressoProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="modulo/:num" element={<ModuloPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </ProgressoProvider>
  );
}
