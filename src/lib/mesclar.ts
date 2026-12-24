// Junta o progresso de dois aparelhos sem perder nada.
// `base` é o último estado em que aparelho e nuvem estavam iguais: comparando com ela
// dá para saber de que lado veio cada mudança (inclusive o que foi desmarcado ou apagado).

export const CAMPOS = ['progressoModulos', 'quizAnswers', 'aprovados', 'diario', 'maquina', 'licoes', 'revisao', 'premios'] as const;
export type Campo = (typeof CAMPOS)[number];
export type Pacote = Partial<Record<Campo, string>>; // cada campo guarda o mesmo JSON do localStorage

type Mapa = Record<string, unknown>;

function abrir(json: string | undefined): Mapa {
  try {
    const v: unknown = JSON.parse(json ?? '{}');
    if (Array.isArray(v)) return Object.fromEntries(v.map((id) => [String(id), true]));
    return v && typeof v === 'object' ? (v as Mapa) : {};
  } catch {
    return {};
  }
}

const igual = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const respondidas = (v: unknown) => (Array.isArray(v) ? v.filter((x) => x !== null).length : 0);

// os dois lados mudaram o mesmo item: fica o que preserva mais estudo
function desempatar(campo: Campo, a: unknown, b: unknown): unknown {
  if (a === undefined) return b;
  if (b === undefined) return a;
  if (campo === 'quizAnswers') return respondidas(b) > respondidas(a) ? b : a;
  if (campo === 'revisao') return ((b as { n?: number })?.n ?? 0) < ((a as { n?: number })?.n ?? 0) ? b : a;
  return a || b;
}

function mapa(campo: Campo, base: Mapa, local: Mapa, nuvem: Mapa): Mapa {
  const saida: Mapa = {};
  for (const k of [...new Set([...Object.keys(local), ...Object.keys(nuvem)])].sort()) {
    const [b, l, n] = [base[k], local[k], nuvem[k]];
    const v = igual(l, b) ? n : igual(n, b) ? l : desempatar(campo, l, n);
    if (v !== undefined) saida[k] = v;
  }
  return saida;
}

interface Dia { dia?: string; escolhas?: number[]; ids?: string[]; checkpoint?: boolean; ofensiva?: number; ultimoCumprido?: string }
const emDias = (d: string) => Math.round(Date.parse(d + 'T00:00:00Z') / 86400000);

function diario(a: Dia, b: Dia): Dia {
  if (!a.dia) return b;
  if (!b.dia) return a;
  // tarefas do dia: vale o dia mais novo; no mesmo dia, quem respondeu mais
  const [x, y] = b.dia > a.dia || (b.dia === a.dia && respondidas(b.escolhas) > respondidas(a.escolhas)) ? [b, a] : [a, b];
  const saida = { ...x, checkpoint: !!x.checkpoint || (x.dia === y.dia && !!y.checkpoint) };
  // sequência: junta os dois períodos de dias seguidos quando eles se encostam
  const [novo, velho] = (b.ultimoCumprido ?? '') > (a.ultimoCumprido ?? '') ? [b, a] : [a, b];
  saida.ultimoCumprido = novo.ultimoCumprido ?? '';
  saida.ofensiva = novo.ofensiva ?? 0;
  if (novo.ultimoCumprido && velho.ultimoCumprido && novo.ofensiva && velho.ofensiva) {
    const fim = emDias(novo.ultimoCumprido);
    const inicio = fim - novo.ofensiva + 1;
    if (emDias(velho.ultimoCumprido) >= inicio - 1) {
      saida.ofensiva = fim - Math.min(inicio, emDias(velho.ultimoCumprido) - velho.ofensiva + 1) + 1;
    }
  }
  return saida;
}

export function mesclar(base: Pacote, local: Pacote, nuvem: Pacote): Pacote {
  const saida: Pacote = {};
  for (const c of CAMPOS) {
    if (local[c] === undefined && nuvem[c] === undefined) continue;
    if (local[c] === nuvem[c]) { saida[c] = local[c]; continue; }
    const [b, l, n] = [abrir(base[c]), abrir(local[c]), abrir(nuvem[c])];
    const junto = c === 'diario' ? diario(l, n) : mapa(c, b, l, n);
    if (Object.keys(junto).length === 0) continue; // campo vazio não é guardado
    const json = JSON.stringify(c === 'maquina' ? Object.keys(junto) : junto);
    // mesma informação em outra ordem não conta como mudança
    saida[c] = mesmaCoisa(json, local[c]) ? local[c] : mesmaCoisa(json, nuvem[c]) ? nuvem[c] : json;
  }
  return saida;
}

const ordenado = (json: string | undefined) => JSON.stringify(Object.entries(abrir(json)).sort(([a], [b]) => (a < b ? -1 : 1)));
const mesmaCoisa = (a: string | undefined, b: string | undefined) => a !== undefined && b !== undefined && ordenado(a) === ordenado(b);
export const mesmoPacote = (a: Pacote, b: Pacote) => CAMPOS.every((c) => a[c] === b[c]);
