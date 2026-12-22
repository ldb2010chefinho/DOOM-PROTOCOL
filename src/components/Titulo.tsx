import { TOTAL_MODULOS } from '../data/modulos';
import { RANKS } from '../lib/ranks';
import { useProgresso } from '../hooks/useProgresso';

// O título do aluno, com explicação ao tocar
export default function Titulo({ className = '', prefixo = '' }: { className?: string; prefixo?: string }) {
  const { rank, totalAprovados, animarRank } = useProgresso();
  const proximo = RANKS.find((r) => r.min > rank.min);
  const faltam = proximo ? Math.ceil(proximo.min * TOTAL_MODULOS) - totalAprovados : 0;

  return (
    <details className={'titulo ' + className}>
      <summary className={animarRank ? 'rank-updated' : ''}>{prefixo}<span className="titulo-nome">{rank.label}</span></summary>
      <div className="titulo-explica">
        <p>É o seu título no reino. Ele sobe conforme você passa nos quizzes.</p>
        <p>
          {proximo
            ? `Próximo: ${proximo.label}. ${faltam === 1 ? 'Falta 1 quiz.' : `Faltam ${faltam} quizzes.`}`
            : 'Você chegou ao título mais alto.'}
        </p>
      </div>
    </details>
  );
}
