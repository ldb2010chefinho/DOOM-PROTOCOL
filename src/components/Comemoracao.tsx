import { useProgresso } from '../hooks/useProgresso';
import { DoomChamada, DoomMagia, Guardiao } from './Arte';

// Aparece dentro do resultado do quiz. Título novo: Doom com bruxaria. Senão, alterna Doom e autômato.
export default function Comemoracao({ tituloAntes }: { tituloAntes: string }) {
  const { rank, totalAprovados } = useProgresso();
  const subiu = rank.label !== tituloAntes;

  return (
    <div className="comemoracao" role="status">
      {subiu ? <DoomMagia /> : totalAprovados % 2 ? <DoomChamada /> : <Guardiao tipo="automato-festa" />}
      <div>
        <strong>{subiu ? `Novo título: ${rank.label}` : 'Módulo aprovado'}</strong>
        <p>Módulos aprovados: {totalAprovados}. Doom está observando.</p>
      </div>
    </div>
  );
}
