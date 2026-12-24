// Nas páginas de estudo, o lugar do módulo numa faixa baixa e parada: liga com o mapa sem disputar a atenção
import { ORDEM } from '../lib/ordem';
import { LUGARES, pintura } from './Mapa';

export default function FaixaLugar({ mod }: { mod: string }) {
  const i = Math.max(0, ORDEM.indexOf(mod));
  return (
    <div className="faixa-lugar">
      <img src={pintura(i)} alt="" />
      <span>{LUGARES[i]}</span>
    </div>
  );
}
