// Efeito de entrada (fade/slide) quando um elemento aparece na tela.
// Devolve uma função de limpeza para usar no retorno do useEffect.
export function ativarReveal(raiz: HTMLElement, seletor: string): () => void {
  const alvos = raiz.querySelectorAll<HTMLElement>(seletor);
  alvos.forEach((el) => el.classList.add('reveal'));

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('in-view');
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
  );

  alvos.forEach((el) => observador.observe(el));
  return () => observador.disconnect();
}
