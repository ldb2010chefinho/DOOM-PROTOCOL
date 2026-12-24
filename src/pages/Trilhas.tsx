import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { feito, modulo, OPCIONAIS, ORDEM, passosDe, proximoPasso } from '../lib/ordem';
import { TRILHAS } from '../data/trilhas';
import { useProgresso } from '../hooks/useProgresso';
import Caminho from '../components/Caminho';
import { IconeCheck } from '../components/Icones';
import Paisagem from '../components/Paisagem';
import { LUGARES, pintura } from '../components/Mapa';
import type { CSSProperties } from 'react';

export default function Trilhas() {
  const pedida = (useLocation().state as { trilha?: string } | null)?.trilha;
  const { progresso, aprovados, licoes, alternarModulo } = useProgresso();
  const proximo = proximoPasso(aprovados, licoes);
  const [trilha, setTrilha] = useState(() => pedida ?? (TRILHAS.find((t) => proximo && t.modulos.includes(proximo.mod)) ?? TRILHAS[0]).id);

  useEffect(() => {
    document.title = 'Trilhas | DOOM PROTOCOL';
    return () => { document.title = 'DOOM PROTOCOL'; };
  }, []);

  return (
    <>
      <section className="section">
        <Paisagem cena={[3, 6, 13, 16][Math.max(0, TRILHAS.findIndex((t) => t.id === trilha))]} foco="30% 72%">
          <div><h1 className="titulo-simples">Trilhas</h1><p>O mapa do curso inteiro: escolha para onde ir.</p></div>
        </Paisagem>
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
              const passos = passosDe(num);
              return (
                <li key={num}>
                  <Link className="module-card" to={`/modulo/${num}`} style={{ '--lugar': `url(${pintura(ORDEM.indexOf(num))})` } as CSSProperties}>
                    <span className="module-card-num">{i + 1}</span>
                    <span className="module-card-title">{m.titulo}<span className="sala-lugar">{LUGARES[ORDEM.indexOf(num)]}</span></span>
                    <span className="sala-tempo">
                      {aprovados[num] ? '◆ aprovado' : OPCIONAIS.includes(num) ? `opcional, ${m.tempo}` : m.tempo}
                    </span>
                  </Link>
                  <button type="button" className={'module-card-check' + (lido ? ' done' : '')} aria-label={`Marcar ${m.titulo} como lido`} aria-pressed={lido} onClick={() => alternarModulo(num)}>
                    {lido ? <IconeCheck /> : null}
                  </button>
                  {passos.length > 1 && (
                    // só o módulo da vez começa aberto, para a página não ficar enorme
                    <details className="caminho-caixa" open={num === proximo?.mod}>
                      <summary>{passos.filter((x) => feito(x, aprovados, licoes)).length} de {passos.length} passos</summary>
                      <Caminho num={num} atual={proximo} />
                    </details>
                  )}
                </li>
              );
            })}
          </ul>
        ))}
      </section>
      <p className="aviso-curto">
        Use estas técnicas só em máquinas suas ou com autorização escrita. Invadir sistemas é crime (art. 154-A do Código Penal).
      </p>
    </>
  );
}
