import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { lerDiario } from '../lib/diario';
import MissaoDiaria from '../components/MissaoDiaria';

export default function Missao() {
  const [diario, setDiario] = useState(lerDiario);
  useEffect(() => {
    document.title = 'Missão de hoje | DOOM PROTOCOL';
    return () => { document.title = 'DOOM PROTOCOL'; };
  }, []);
  return (
    <div className="missao-tela">
      <MissaoDiaria diario={diario} setDiario={setDiario} />
      <Link className="link-botao licao-link" to="/">Voltar ao início</Link>
    </div>
  );
}
