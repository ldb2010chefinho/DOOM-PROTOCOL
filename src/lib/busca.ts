import { MODULOS, RESUMO } from '../data/modulos';
import { obterConteudo } from './conteudo';

export interface ItemBusca {
  modulo: string; // "01".."17" ou "resumo"
  card: number; // posição do card dentro do módulo
  titulo: string;
  tituloModulo: string;
  texto: string;
  normTitulo: string;
  normModulo: string;
  normTexto: string;
}

// Remove acentos e põe em minúsculas: "Tríade" casa com "triade".
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

let cache: ItemBusca[] | null = null;

function indexar(modulo: string, tituloModulo: string, html: string, saida: ItemBusca[]) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('.card').forEach((card, indice) => {
    const titulo = card.querySelector('h3')?.textContent?.trim() || tituloModulo;
    const texto = (card.textContent ?? '').replace(titulo, '').replace(/\s+/g, ' ').trim();
    saida.push({
      modulo,
      card: indice,
      titulo,
      tituloModulo,
      texto,
      normTitulo: normalizar(titulo),
      normModulo: normalizar(tituloModulo),
      normTexto: normalizar(texto),
    });
  });
}

// O índice é montado uma única vez, na primeira busca.
export function obterIndice(): ItemBusca[] {
  if (cache) return cache;
  const itens: ItemBusca[] = [];
  MODULOS.forEach((m) => indexar(m.num, m.tituloCompleto, obterConteudo('mod' + m.num), itens));
  indexar('resumo', RESUMO.titulo, obterConteudo('resumo'), itens);
  cache = itens;
  return itens;
}

export function buscar(consulta: string, limite = 10): ItemBusca[] {
  const q = normalizar(consulta.trim());
  if (!q) return [];
  return obterIndice()
    .map((item) => {
      let pontos = 0;
      if (item.normTitulo.includes(q)) pontos += 3;
      if (item.normModulo.includes(q)) pontos += 2;
      if (item.normTexto.includes(q)) pontos += 1;
      return { item, pontos };
    })
    .filter((r) => r.pontos > 0)
    .sort((a, b) => b.pontos - a.pontos)
    .slice(0, limite)
    .map((r) => r.item);
}
