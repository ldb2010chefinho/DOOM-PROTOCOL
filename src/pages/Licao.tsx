import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { LICOES, licoesDe, type Licao } from '../data/licoes';
import { useProgresso } from '../hooks/useProgresso';
import { registrarConclusao } from '../lib/diario';
import { modulo, proximoPasso } from '../lib/ordem';
import { abrirMaquina } from '../components/Maquina';
import { Guardiao } from '../components/Arte';
import Recompensa, { useAntes } from '../components/Recompensa';
import Perguntas, { Revisar } from '../components/Perguntas';
import FaixaLugar from '../components/FaixaLugar';

export default function LicaoPage() {
  const { id } = useParams();
  const licao = LICOES.find((l) => l.id === id);
  // key: cada lição começa do zero
  return licao ? <Conteudo key={licao.id} licao={licao} /> : <Navigate to="/" replace />;
}

function Conteudo({ licao }: { licao: Licao }) {
  const { aprovados, licoes, concluirLicao } = useProgresso();
  const antes = useAntes();
  const [etapa, setEtapa] = useState<'ler' | 'perguntas' | 'fim'>('ler');
  const [marcadas, setMarcadas] = useState<(number | null)[]>(() => licao.perguntas.map(() => null));
  const irmas = licoesDe(licao.mod);
  const acertos = licao.perguntas.filter((p, i) => marcadas[i] === p.correct).length;
  const proximo = proximoPasso(aprovados, { ...licoes, [licao.id]: true }, licao.id);

  useEffect(() => {
    document.title = `${licao.titulo} | DOOM PROTOCOL`;
    return () => { document.title = 'DOOM PROTOCOL | Instituto de Cibersegurança de Latvéria'; };
  }, [licao]);
  useEffect(() => { window.scrollTo(0, 0); }, [etapa]);

  function terminar() {
    concluirLicao(licao.id);
    registrarConclusao();
    setEtapa('fim');
  }

  return (
    <section className="section licao estudo">
      {etapa !== 'perguntas' && <FaixaLugar mod={licao.mod} />}
      <p className="licao-onde"><Link to={`/modulo/${licao.mod}`}>{modulo(licao.mod).curto}</Link>: lição {irmas.indexOf(licao) + 1} de {irmas.length}, cerca de {licao.min} min</p>
      <h2 className="titulo-simples">{licao.titulo}</h2>

      {etapa === 'ler' && (
        <>
          <div className="card licao-texto" dangerouslySetInnerHTML={{ __html: licao.html }} />
          <div className="licao-acoes">
            <div className="licao-principal"><button type="button" className="btn-primary" onClick={() => setEtapa('perguntas')}>Responder {licao.perguntas.length} perguntas</button></div>
            {licao.maquina && <button type="button" className="btn-quiet link-botao" onClick={abrirMaquina}>Abrir máquina</button>}
            <Link className="link-botao licao-link" to={`/modulo/${licao.mod}`}>Ler o módulo completo</Link>
          </div>
        </>
      )}

      {etapa === 'perguntas' && (
        <div className="card quiz-card in-view" data-total={licao.perguntas.length}>
          <div className="quiz-container">
            <Perguntas perguntas={licao.perguntas} marcadas={marcadas} responder={(q, o) => setMarcadas((m) => m.map((v, i) => (i === q ? o : v)))} terminar={terminar} />
          </div>
          <button type="button" className="link-botao licao-link" onClick={() => setEtapa('ler')}>Voltar ao texto</button>
        </div>
      )}

      {etapa === 'fim' && (
        <div className="quiz-fim" role="status">
          <Guardiao tipo="automato-festa" />
          <p className="licao-placar"><strong>Lição concluída.</strong> Você acertou {acertos} de {licao.perguntas.length}.</p>
          <Recompensa antes={antes} />
          <Revisar perguntas={licao.perguntas} marcadas={marcadas} />
          {proximo && <div className="licao-principal"><Link className="btn-primary quiz-proxima" to={proximo.rota}>Próxima lição: {proximo.titulo}</Link></div>}
          <Link className="link-botao licao-link" to="/">Voltar ao início</Link>
        </div>
      )}
    </section>
  );
}
