import { useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { TEM_CONTA, useConta } from '../lib/nuvem';

// O progresso vive só no navegador: isto leva para outro aparelho
const CHAVES = ['progressoModulos', 'quizAnswers', 'aprovados', 'diario', 'maquina', 'licoes', 'revisao', 'premios'].map((n) => `doomProtocol.${n}.v1`);

export default function Backup() {
  const { estado } = useConta();
  const [aviso, setAviso] = useState('');

  function exportar() {
    const chaves = Object.fromEntries(CHAVES.map((c) => [c, localStorage.getItem(c)]).filter(([, v]) => v !== null));
    const url = URL.createObjectURL(new Blob([JSON.stringify({ app: 'doomProtocol', chaves })], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'doom-protocol-progresso.json' });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function importar(e: ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0];
    e.target.value = '';
    if (!arquivo) return;
    try {
      const dados = JSON.parse(await arquivo.text());
      if (dados?.app !== 'doomProtocol') throw new Error();
      // só as chaves conhecidas, e cada uma precisa ser um objeto ou lista
      const validas = CHAVES.filter((c) => typeof dados.chaves?.[c] === 'string');
      for (const c of validas) if (typeof JSON.parse(dados.chaves[c]) !== 'object' || dados.chaves[c] === 'null') throw new Error();
      if (!window.confirm('Trocar o progresso deste aparelho pelo do arquivo?')) return;
      for (const c of CHAVES) {
        if (validas.includes(c)) localStorage.setItem(c, dados.chaves[c]);
        else localStorage.removeItem(c);
      }
      window.location.reload();
    } catch {
      setAviso('Esse arquivo não é um progresso do Doom Protocol.');
    }
  }

  return (
    <section className="backup">
      {estado !== 'dentro' && <p>Seu progresso fica salvo só neste aparelho.{TEM_CONTA && <> <Link to="/conta">Entre com o Google</Link> para usar em outros.</>}</p>}
      {estado === 'dentro' && <p><Link to="/conta">Ver sua conta Google</Link></p>}
      <button type="button" onClick={exportar}>Exportar progresso</button>
      <label>Importar progresso<input type="file" accept="application/json,.json" onChange={importar} /></label>
      <p role="alert">{aviso}</p>
    </section>
  );
}
