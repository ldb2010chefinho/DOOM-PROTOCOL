import { useEffect } from 'react';
import { TOTAL_MODULOS } from '../data/modulos';
import { TRILHAS } from '../data/trilhas';
import { folgas, MAX_FOLGAS } from '../lib/premios';
import { estadoAtual, guardarSelos, SELOS, temSelo } from '../lib/recompensas';
import { PASSOS } from '../lib/ordem';
import { useProgresso } from '../hooks/useProgresso';
import Backup from '../components/Backup';
import Titulo from '../components/Titulo';
import Paisagem from '../components/Paisagem';
import { DoomChamada } from '../components/Arte';

export default function Perfil() {
  const { aprovados, licoes, totalAprovados } = useProgresso();
  const estado = estadoAtual(aprovados, licoes);
  const ganhos = SELOS.filter((s) => temSelo(s, estado)).length;
  useEffect(() => guardarSelos(estado));
  useEffect(() => {
    document.title = 'Perfil | DOOM PROTOCOL';
    return () => { document.title = 'DOOM PROTOCOL'; };
  }, []);

  const todas = PASSOS.filter((p) => p.licao);
  const numeros = [
    { nome: 'Dias seguidos', valor: estado.ofensiva },
    { nome: 'Francos latverianos', valor: estado.francos },
    { nome: 'Lições feitas', valor: `${todas.filter((p) => licoes[p.id]).length}/${todas.length}` },
    { nome: 'Provas aprovadas', valor: `${totalAprovados}/${TOTAL_MODULOS}` },
  ];

  return (
    <section className="section perfil">
      <Paisagem cena={23} foco="79% 62%">
        <DoomChamada />
        <div>
          <h1 className="titulo-simples">Seu perfil</h1>
          <Titulo prefixo="Nível: " />
        </div>
      </Paisagem>

      <dl className="perfil-numeros">
        {numeros.map((n) => <div key={n.nome}><dt>{n.nome}</dt><dd>{n.valor}</dd></div>)}
      </dl>

      {estado.ofensiva > 0 && (
        <p className="perfil-folgas">Folgas guardadas: {folgas(estado.premios)} de {MAX_FOLGAS}. Cada 7 dias seguidos valem uma folga, que segura sua sequência se você faltar um dia.</p>
      )}

      <div className="bloco">
        <h2>Selos de Latvéria</h2>
        {ganhos === 0 ? <p>Conclua a primeira lição para ganhar o primeiro selo.</p> : (
          <ul className="selos">
            {SELOS.map((s) => {
              const tem = temSelo(s, estado);
              return <li key={s.id} className={tem ? 'ganho' : ''}><i aria-hidden="true">{tem ? '◆' : '◇'}</i><div><strong>{s.nome}</strong><p>{tem ? s.nota : s.como}</p></div></li>;
            })}
          </ul>
        )}
      </div>

      <div className="bloco">
        <h2>Provas por trilha</h2>
        <ul className="perfil-trilhas">
          {TRILHAS.map((t) => {
            const feitos = t.modulos.filter((n) => aprovados[n]).length;
            return (
              <li key={t.id}>
                <span>{t.nome}</span><span>{feitos} de {t.modulos.length}</span>
                <span className="trilha-barra" aria-hidden="true"><i style={{ width: (feitos / t.modulos.length) * 100 + '%' }} /></span>
              </li>
            );
          })}
        </ul>
      </div>
      <Backup />
    </section>
  );
}
