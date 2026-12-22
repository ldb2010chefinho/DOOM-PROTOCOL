import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { lerDiario } from '../lib/diario';
import { modulo, proximoModulo } from '../lib/ordem';
import Titulo from '../components/Titulo';
import { TRILHAS } from '../data/trilhas';
import { useProgresso } from '../hooks/useProgresso';
import { CenaTrono } from '../components/Arte';
import { IconeCheck } from '../components/Icones';
import { abrirMaquina } from '../components/Maquina';
import MissaoDiaria from '../components/MissaoDiaria';

export default function Home() {
  const location = useLocation();
  const { progresso, aprovados, alternarModulo } = useProgresso();
  const [trilha, setTrilha] = useState(TRILHAS[0].id);

  useEffect(() => { document.title = 'DOOM PROTOCOL | Instituto de Cibersegurança de Latvéria'; }, []);

  const state = location.state as { rolarPara?: string } | null;
  useEffect(() => {
    if (!state?.rolarPara) return;
    const t = setTimeout(() => document.getElementById(state.rolarPara!)?.scrollIntoView({ behavior: 'smooth' }), 80);
    return () => clearTimeout(t);
  }, [state?.rolarPara, location.key]);

  const [diario, setDiario] = useState(lerDiario);
  const proximo = proximoModulo(aprovados);
  // decidido ao abrir a página, para a tela não mudar no meio de uma resposta
  const [voltou] = useState(() =>
    [progresso, aprovados].some((r) => Object.values(r).some(Boolean)) || diario.ofensiva > 0 || diario.escolhas.length > 0);
  const missao = <MissaoDiaria diario={diario} setDiario={setDiario} />;

  return (
    <>
      {voltou ? (
        <>
          <section className="painel" id="inicio">
            <h1>Bom te ver de novo</h1>
            <div className="painel-dados">
              <span className="painel-seq">Sequência: {diario.ofensiva} {diario.ofensiva === 1 ? 'dia' : 'dias'}</span>
              <Titulo prefixo="Nível: " />
            </div>
            {proximo ? (
              <Link className="btn-primary painel-continuar" to={`/modulo/${proximo}`}>
                Continuar: {modulo(proximo).titulo}
              </Link>
            ) : (
              <p>Você passou em todos os quizzes. Faça a missão de hoje para não esquecer.</p>
            )}
            <button type="button" className="btn-quiet link-botao" onClick={abrirMaquina}>Testar o terminal</button>
          </section>
          {missao}
        </>
      ) : (
        <section className="abertura" id="inicio">
          <div className="abertura-texto">
            <h1>Aprenda cibersegurança mexendo</h1>
            <p>Do zero, com quizzes e um Linux de verdade no navegador. De graça.</p>
            <div className="hero-actions">
              <Link className="btn-primary" to={`/modulo/${proximo}`}>Começar do zero</Link>
              <button type="button" className="btn-quiet link-botao" onClick={abrirMaquina}>Testar o terminal</button>
            </div>
            <ol className="passos">
              <li>Aprenda</li>
              <li>Pratique</li>
              <li>Volte amanhã</li>
            </ol>
          </div>
          <div className="abertura-cena">
            <CenaTrono />
          </div>
        </section>
      )}

      <section className="section" id="modulos">
        <h2 className="titulo-simples">{voltou ? 'Trilhas' : 'Escolha uma trilha'}</h2>
        <div className="trilhas">
          {TRILHAS.map((t) => {
            const feitos = t.modulos.filter((n) => aprovados[n]).length;
            return (
              <button key={t.id} type="button" className={'trilha' + (t.id === trilha ? ' ativa' : '')} aria-pressed={t.id === trilha} onClick={() => setTrilha(t.id)}>
                <img src={t.imagem} alt="" />
                <strong>{t.nome}</strong>
                <span>{t.frase}</span>
                <span className="trilha-barra" role="img" aria-label={`${feitos} de ${t.modulos.length} módulos aprovados`}>
                  <i style={{ width: (feitos / t.modulos.length) * 100 + '%' }} />
                </span>
              </button>
            );
          })}
        </div>

        {TRILHAS.map((t) => (
          <ul key={t.id} className="salas" hidden={t.id !== trilha}>
            {t.modulos.map((num) => {
              const m = modulo(num);
              const lido = !!progresso[num];
              return (
                <li key={num}>
                  <Link className="module-card" to={`/modulo/${num}`}>
                    <span className="module-card-num">{num}</span>
                    <span className="module-card-title">{m.titulo}</span>
                    <span className="sala-tempo">{aprovados[num] ? '◆ aprovado' : m.tempo}</span>
                  </Link>
                  <button type="button" className={'module-card-check' + (lido ? ' done' : '')} aria-label={`Marcar Módulo ${num} como lido`} aria-pressed={lido} onClick={() => alternarModulo(num)}>
                    {lido ? <IconeCheck /> : null}
                  </button>
                </li>
              );
            })}
          </ul>
        ))}
      </section>

      {!voltou && missao}

      <p className="aviso-curto">
        Use estas técnicas só em máquinas suas ou com autorização escrita. Invadir sistemas é crime (art. 154-A do Código Penal).
      </p>
    </>
  );
}
