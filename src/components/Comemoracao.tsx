import { useProgresso } from '../hooks/useProgresso';
import { CenaTrono, DoomChamada, DoomMagia } from './Arte';

// Aparece dentro do resultado do quiz. Título novo: o trono. Senão, alterna rosto e bruxaria.
export default function Comemoracao({ tituloAntes }: { tituloAntes: string }) {
  const { rank, totalAprovados } = useProgresso();
  const subiu = rank.label !== tituloAntes;

  return (
    <div className="comemoracao" role="status">
      {subiu ? <CenaTrono /> : totalAprovados % 2 ? <DoomChamada /> : <DoomMagia />}
      <div>
        <strong>{subiu ? `Novo título: ${rank.label}` : 'Lição concluída'}</strong>
        <p>Módulos aprovados: {totalAprovados}. Doom está observando.</p>
      </div>
    </div>
  );
}
