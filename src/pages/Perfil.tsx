import { useEffect } from 'react';
import { TOTAL_MODULOS } from '../data/modulos';
import { TRILHAS } from '../data/trilhas';
import { lerDiario } from '../lib/diario';
import { PASSOS } from '../lib/ordem';
import { useProgresso } from '../hooks/useProgresso';
import Backup from '../components/Backup';
import Titulo from '../components/Titulo';
import { DoomChamada } from '../components/Arte';

export default function Perfil() {
  const { aprovados, licoes, totalAprovados } = useProgresso();
  const { ofensiva } = lerDiario();
  useEffect(() => {
    document.title = 'Perfil | DOOM PROTOCOL';
    return () => { document.title = 'DOOM PROTOCOL'; };
  }, []);

  const todas = PASSOS.filter((p) => p.licao);
  const numeros = [
    { nome: 'Dias seguidos', valor: ofensiva },
    { nome: 'Lições feitas', valor: `${todas.filter((p) => licoes[p.id]).length}/${todas.length}` },
    { nome: 'Provas aprovadas', valor: `${totalAprovados}/${TOTAL_MODULOS}` },
  ];

  return (
    <section className="section perfil">
      <div className="perfil-topo">
        <DoomChamada />
        <div>
          <h1 className="titulo-simples">Seu perfil</h1>
          <Titulo prefixo="Nível: " />
        </div>
      </div>

      <dl className="perfil-numeros">
        {numeros.map((n) => <div key={n.nome}><dt>{n.nome}</dt><dd>{n.valor}</dd></div>)}
      </dl>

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
