import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MODULOS } from '../data/modulos';
import { TRILHAS } from '../data/trilhas';
import { useProgresso } from '../hooks/useProgresso';
import { Guardiao } from '../components/Arte';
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

  // próximo passo: o primeiro módulo ainda não aprovado, na ordem das trilhas
  const proximo = TRILHAS.flatMap((t) => t.modulos).find((n) => !aprovados[n]);
  const comecou = Object.keys(progresso).length > 0;

  return (
    <>
      <section className="abertura" id="inicio">
        <div className="abertura-texto">
          <h1>Aprenda cibersegurança mexendo</h1>
          <p>Um Linux de verdade dentro do navegador, sem instalar nada.</p>
          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={abrirMaquina}>Ligar minha máquina</button>
            {proximo && (
              <Link className="btn-quiet" to={`/modulo/${proximo}`}>
                {comecou ? `Continuar no módulo ${proximo}` : 'Começar pelo módulo 01'}
              </Link>
            )}
          </div>
        </div>
        <div className="abertura-cena">
          <button type="button" className="mini-terminal" onClick={abrirMaquina} aria-label="Abrir a máquina virtual">
            <span className="mini-barra" aria-hidden="true"><i /><i /><i /></span>
            <span aria-hidden="true">aluno@latveria:~$ ls -a<br />.&nbsp;&nbsp;..&nbsp;&nbsp;.segredo&nbsp;&nbsp;tarefas<br />aluno@latveria:~$ <b /></span>
          </button>
          <Guardiao tipo="automato" altura={170} />
        </div>
      </section>

      <section className="section" id="modulos">
        <h2 className="titulo-simples">Escolha uma trilha</h2>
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
              const m = MODULOS.find((x) => x.num === num)!;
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

      <MissaoDiaria />

      <p className="aviso-curto">
        Use estas técnicas só em máquinas suas ou com autorização escrita. Invadir sistemas é crime (art. 154-A do Código Penal).
      </p>
    </>
  );
}
