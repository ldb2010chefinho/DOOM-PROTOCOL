import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { RESUMO } from '../data/modulos';
import { obterConteudo } from '../lib/conteudo';
import ConteudoHtml from '../components/ConteudoHtml';

export default function Glossario() {
  const location = useLocation();
  const card = (location.state as { card?: number } | null)?.card;
  useEffect(() => { document.title = 'Glossário | DOOM PROTOCOL'; }, []);
  return (
    <section className="section" id="resumo">
      <div className="section-header"><h2>{RESUMO.titulo}</h2></div>
      <ConteudoHtml html={obterConteudo('resumo')} destacarCard={card} chaveNavegacao={location.key} />
    </section>
  );
}
