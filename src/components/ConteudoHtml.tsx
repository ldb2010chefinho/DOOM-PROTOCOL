import { useEffect, useMemo, useRef } from 'react';
import hljs from '../lib/highlight';
import { agrupar } from '../lib/partes';
import { ativarReveal } from '../lib/reveal';

interface Props {
  html: string;
  /** posição do card a destacar (vem da busca) */
  destacarCard?: number;
  /** muda a cada navegação, para repetir o destaque */
  chaveNavegacao?: string;
  /** no celular: mostra só esta parte, sem o índice */
  parte?: number;
}

// Renderiza o conteúdo dos módulos (HTML em src/content) e liga os "extras":
// realce de código, botão de copiar e animação de entrada.
export default function ConteudoHtml({ html, destacarCard, chaveNavegacao, parte }: Props) {
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = raiz.current;
    if (!el) return;

    el.querySelectorAll<HTMLElement>('pre code').forEach((codigo) => {
      if (!codigo.dataset.highlighted) hljs.highlightElement(codigo);
    });

    el.querySelectorAll('pre').forEach((pre) => {
      if (pre.querySelector('.copy-btn')) return;
      const botao = document.createElement('button');
      botao.className = 'copy-btn';
      botao.type = 'button';
      botao.textContent = 'Copiar';
      botao.setAttribute('aria-label', 'Copiar código');
      botao.addEventListener('click', () => {
        const codigo = pre.querySelector('code');
        const texto = codigo ? codigo.innerText : pre.innerText;
        navigator.clipboard.writeText(texto).then(
          () => {
            botao.textContent = 'Copiado!';
            botao.classList.add('copied');
            setTimeout(() => { botao.textContent = 'Copiar'; botao.classList.remove('copied'); }, 1800);
          },
          () => {
            botao.textContent = 'Erro';
            setTimeout(() => { botao.textContent = 'Copiar'; }, 1800);
          },
        );
      });
      pre.appendChild(botao);
    });

    // código comprido começa recolhido
    el.querySelectorAll('pre').forEach((pre) => {
      const linhas = (pre.querySelector('code') ?? pre).textContent!.trimEnd().split('\n').length;
      if (linhas <= 20 || pre.closest('details')) return;
      const caixa = document.createElement('details');
      caixa.className = 'codigo-longo';
      const titulo = document.createElement('summary');
      titulo.textContent = `Ver o código (${linhas} linhas)`;
      pre.replaceWith(caixa);
      caixa.append(titulo, pre);
    });

    return ativarReveal(el, '.card, .table-wrap');
  }, [html]);

  useEffect(() => {
    if (!raiz.current) return;
    agrupar([...raiz.current.children]).forEach((g, i) => g.forEach((el) => { (el as HTMLElement).hidden = parte !== undefined && i !== parte; }));
  }, [html, parte]);

  // Vindo da busca: rola até o card e faz ele piscar
  useEffect(() => {
    if (destacarCard === undefined) return;
    const card = raiz.current?.querySelectorAll<HTMLElement>('.card')[destacarCard];
    if (!card) return;
    const t1 = setTimeout(() => {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.add('jump-flash');
    }, 100);
    const t2 = setTimeout(() => card.classList.remove('jump-flash'), 1600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [destacarCard, chaveNavegacao, html]);

  // índice das seções: botões, porque o # da URL já é usado pelas rotas
  const secoes = useMemo(() => [...new DOMParser().parseFromString(html, 'text/html').querySelectorAll('h3')].map((h) => h.textContent ?? ''), [html]);

  return (
    <>
      {parte === undefined && secoes.length > 2 && (
        <nav className="indice" aria-label="Neste módulo">
          <ul>
            {secoes.map((t, i) => (
              <li key={i}><button type="button" onClick={() => raiz.current?.querySelectorAll('h3')[i]?.scrollIntoView({ behavior: 'smooth' })}>{t}</button></li>
            ))}
          </ul>
        </nav>
      )}
      <div ref={raiz} dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
