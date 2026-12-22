import { alternarMascara, useEstiloMascara } from '../hooks/useEstiloMascara';

export default function Footer() {
  const estilo = useEstiloMascara();
  return (
    <footer>
      <p>◈ DOOM PROTOCOL v2.0 | Instituto de Treinamento Latveriano</p>
      <p>Por ordem de Doom. Acesso autorizado. Todos os protocolos monitorados.</p>
      <p className="fan-note">Projeto de fã e fins educacionais. Latvéria e Doctor Doom pertencem à Marvel; sem afiliação.</p>
      <p>
        <button type="button" className="btn-quiet" onClick={alternarMascara}>
          Máscara: {estilo === 'pixel' ? 'pixel art' : 'clássica'} (trocar)
        </button>
      </p>
    </footer>
  );
}
