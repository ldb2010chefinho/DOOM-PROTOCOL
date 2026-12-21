// Conteúdo dos módulos: cada arquivo src/content/modNN.html vira uma string.
// O Vite embute todos no site (import.meta.glob + ?raw), então não há fetch.
const arquivos = import.meta.glob('../content/*.html', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function obterConteudo(nome: string): string {
  return arquivos[`../content/${nome}.html`] ?? '';
}
