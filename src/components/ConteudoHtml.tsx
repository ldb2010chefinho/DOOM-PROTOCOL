import { useEffect, useRef } from 'react';
import hljs from '../lib/highlight';
import { ativarReveal } from '../lib/reveal';

interface Props {
  html: string;
  /** posição do card a destacar (vem da busca) */
  destacarCard?: number;
  /** muda a cada navegação, para repetir o destaque */
  chaveNavegacao?: string;
}

// Renderiza o conteúdo dos módulos (HTML em src/content) e liga os "extras":
// realce de código, botão de copiar e animação de entrada.
export default function ConteudoHtml({ html, destacarCard, chaveNavegacao }: Props) {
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

    return ativarReveal(el, '.card, .table-wrap');
  }, [html]);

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

  return <div ref={raiz} dangerouslySetInnerHTML={{ __html: html }} />;
}
