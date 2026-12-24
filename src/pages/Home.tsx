import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { lerDiario } from '../lib/diario';
import { feito, lugar, modulo, passosDe, proximoPasso } from '../lib/ordem';
import { useProgresso } from '../hooks/useProgresso';
import Caminho from '../components/Caminho';
import Titulo from '../components/Titulo';
import { CenaDoom, DoomChamada } from '../components/Arte';
import { abrirMaquina } from '../components/Maquina';
import { estadoAtual } from '../lib/recompensas';
import MissaoDiaria from '../components/MissaoDiaria';

// Tela de estudo: quem abre já é aluno, então mostra direto o que fazer agora
export default function Home() {
  const { aprovados, licoes } = useProgresso();
  const [diario, setDiario] = useState(lerDiario);
  useEffect(() => { document.title = 'DOOM PROTOCOL'; }, []);

  const { francos } = estadoAtual(aprovados, licoes);
  const proximo = proximoPasso(aprovados, licoes);
  const passos = proximo ? passosDe(proximo.mod) : [];
  const feitos = passos.filter((p) => feito(p, aprovados, licoes)).length;
  const onde = proximo && lugar(proximo.mod);

  return (
    <div className="hoje">
      <div className="hoje-status">
        <span className="hoje-seq">Sequência: {diario.ofensiva} {diario.ofensiva === 1 ? 'dia' : 'dias'}</span>
        {francos > 0 && <Link className="hoje-francos" to="/perfil">{francos} francos</Link>}
        <Titulo prefixo="Nível: " />
      </div>

      <section className="agora">
        <div className="agora-doom"><CenaDoom /><DoomChamada /></div>
        <div className="agora-texto">
          {proximo ? (
            <>
              <p className="agora-onde">{onde!.trilha.nome}, módulo {onde!.posicao}: {modulo(proximo.mod).curto}</p>
              <h1>{proximo.titulo}</h1>
              <span className="trilha-barra" role="img" aria-label={`${feitos} de ${passos.length} passos do módulo`}>
                <i style={{ width: (feitos / passos.length) * 100 + '%' }} />
              </span>
              <p className="agora-onde">{feitos} de {passos.length} {passos.length === 1 ? 'passo' : 'passos'} do módulo</p>
              <div className="agora-acoes">
                <Link className="btn-primary" to={proximo.rota}>{proximo.licao ? 'Abrir lição' : 'Abrir prova'}</Link>
                <button type="button" className="btn-quiet link-botao" onClick={abrirMaquina}>Usar a máquina</button>
              </div>
            </>
          ) : (
            <>
              <h1>Todas as provas concluídas</h1>
              <p>Faça a missão de hoje para não esquecer.</p>
              <div className="agora-acoes"><Link className="btn-primary" to="/trilhas">Rever uma trilha</Link></div>
            </>
          )}
        </div>
      </section>

      <MissaoDiaria diario={diario} setDiario={setDiario} />

      {proximo && passos.length > 1 && (
        <section className="hoje-caminho">
          <h2>{modulo(proximo.mod).titulo}</h2>
          <Caminho num={proximo.mod} atual={proximo} />
          <Link className="btn-quiet" to="/trilhas">Ver todas as trilhas</Link>
        </section>
      )}
    </div>
  );
}
