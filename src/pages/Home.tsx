import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { lerDiario } from '../lib/diario';
import { modulo, proximoPasso, passosDe, feito, OPCIONAIS } from '../lib/ordem';
import Backup from '../components/Backup';
import Titulo from '../components/Titulo';
import { TRILHAS } from '../data/trilhas';
import { useProgresso } from '../hooks/useProgresso';
import { CenaDoom } from '../components/Arte';
import { IconeCheck } from '../components/Icones';
import { abrirMaquina } from '../components/Maquina';
import MissaoDiaria from '../components/MissaoDiaria';

export default function Home() {
  const location = useLocation();
  const { progresso, aprovados, licoes, alternarModulo } = useProgresso();
  const [trilha, setTrilha] = useState(() => {
    const num = proximoPasso(aprovados, licoes)?.mod;
    return (TRILHAS.find((t) => num && t.modulos.includes(num)) ?? TRILHAS[0]).id;
  });

  useEffect(() => { document.title = 'DOOM PROTOCOL | Instituto de Cibersegurança de Latvéria'; }, []);

  const state = location.state as { rolarPara?: string } | null;
  useEffect(() => {
    if (!state?.rolarPara) return;
    const t = setTimeout(() => document.getElementById(state.rolarPara!)?.scrollIntoView({ behavior: 'smooth' }), 80);
    return () => clearTimeout(t);
  }, [state?.rolarPara, location.key]);

  const [diario, setDiario] = useState(lerDiario);
  const proximo = proximoPasso(aprovados, licoes);
  // decidido ao abrir a página, para a tela não mudar no meio de uma resposta
  const [voltou] = useState(() =>
    [progresso, aprovados, licoes].some((r) => Object.values(r).some(Boolean)) || diario.ofensiva > 0 || diario.escolhas.length > 0);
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
              <Link className="btn-primary painel-continuar" to={proximo.rota}>
                Continuar: {proximo.titulo}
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
            <p>Lições curtas, do zero, com um Linux de verdade no navegador. De graça.</p>
            <div className="hero-actions">
              <Link className="btn-primary" to={proximo?.rota ?? '/licao/01-1'}>Começar do zero</Link>
              <button type="button" className="btn-quiet link-botao" onClick={abrirMaquina}>Testar o terminal</button>
            </div>
            <ol className="passos">
              <li>Aprenda</li>
              <li>Pratique</li>
              <li>Volte amanhã</li>
            </ol>
          </div>
          <div className="abertura-cena">
            <CenaDoom />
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
            {t.modulos.map((num, i) => {
              const m = modulo(num);
              const lido = !!progresso[num];
              return (
                <li key={num}>
                  <Link className="module-card" to={`/modulo/${num}`}>
                    <span className="module-card-num">{i + 1}</span>
                    <span className="module-card-title">{m.titulo}</span>
                    <span className="sala-tempo">
                      {aprovados[num] ? '◆ aprovado' : OPCIONAIS.includes(num) ? `opcional, ${m.tempo}` : m.tempo}
                    </span>
                  </Link>
                  <button type="button" className={'module-card-check' + (lido ? ' done' : '')} aria-label={`Marcar ${m.titulo} como lido`} aria-pressed={lido} onClick={() => alternarModulo(num)}>
                    {lido ? <IconeCheck /> : null}
                  </button>
                  {passosDe(num).length > 1 && (
                    // só o módulo da vez começa aberto, para a página não ficar enorme
                    <details className="caminho-caixa" open={num === proximo?.mod}>
                    <summary>{passosDe(num).filter((x) => feito(x, aprovados, licoes)).length} de {passosDe(num).length} passos</summary>
                    <ol className="caminho" aria-label={`Lições de ${m.titulo}`}>
                      {passosDe(num).map((passo) => {
                        const pronto = feito(passo, aprovados, licoes);
                        const agora = passo.id === proximo?.id;
                        return (
                          <li key={passo.id} className={pronto ? 'feita' : agora ? 'atual' : ''}>
                            <Link to={passo.rota} aria-current={agora ? 'step' : undefined}>
                              <i aria-hidden="true">{pronto ? '◆' : agora ? '▶' : '◇'}</i>
                              {passo.titulo}
                              <span className="sr-only">{pronto ? ' (feita)' : agora ? ' (atual)' : ''}</span>
                            </Link>
                          </li>
                        );
                      })}
                      <li><Link to={`/modulo/${num}`}><i aria-hidden="true">≡</i>Ler o módulo completo</Link></li>
                    </ol>
                    </details>
                  )}
                </li>
              );
            })}
          </ul>
        ))}
      </section>

      {!voltou && missao}

      <Backup />

      <p className="aviso-curto">
        Use estas técnicas só em máquinas suas ou com autorização escrita. Invadir sistemas é crime (art. 154-A do Código Penal).
      </p>
    </>
  );
}
