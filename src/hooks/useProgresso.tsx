import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { TOTAL_MODULOS } from '../data/modulos';
import { obterRank, type Rank } from '../lib/ranks';

// Mesmas chaves do site antigo: quem já tinha progresso salvo não perde nada.
const CHAVE_PROGRESSO = 'doomProtocol.progressoModulos.v1';
const CHAVE_QUIZ = 'doomProtocol.quizAnswers.v1';

type Progresso = Record<string, boolean>;
type Respostas = Record<string, (number | null)[]>;

function ler<T extends object>(chave: string): T {
  try {
    const bruto = localStorage.getItem(chave);
    const valor: unknown = bruto ? JSON.parse(bruto) : {};
    return (valor && typeof valor === 'object' ? valor : {}) as T;
  } catch {
    return {} as T;
  }
}

function gravar(chave: string, valor: object) {
  try {
    if (Object.keys(valor).length === 0) localStorage.removeItem(chave);
    else localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    /* sem localStorage (modo privado, por exemplo): o progresso fica só em memória */
  }
}

interface ProgressoContexto {
  progresso: Progresso;
  respostas: Respostas;
  concluidos: number;
  fracao: number;
  rank: Rank;
  animarRank: boolean; // true depois que o título mudou nesta visita
  salvoVisivel: boolean;
  celebrando: boolean;
  alternarModulo: (mod: string) => void;
  concluirModulo: (mod: string) => void;
  definirResposta: (mod: string, pergunta: number, opcao: number, total: number) => void;
  limparQuiz: (mod: string) => void;
  resetarTudo: () => void;
  fecharCelebracao: () => void;
}

const Contexto = createContext<ProgressoContexto | null>(null);

export function ProgressoProvider({ children }: { children: ReactNode }) {
  const [progresso, setProgresso] = useState<Progresso>(() => ler<Progresso>(CHAVE_PROGRESSO));
  const [respostas, setRespostas] = useState<Respostas>(() => ler<Respostas>(CHAVE_QUIZ));
  const [salvoVisivel, setSalvoVisivel] = useState(false);
  const [celebrando, setCelebrando] = useState(false);

  const concluidos = useMemo(() => Object.values(progresso).filter(Boolean).length, [progresso]);
  const fracao = concluidos / TOTAL_MODULOS;
  const rank = obterRank(fracao);
  const rankInicial = useRef(rank.label);

  // Salva quando algo muda (e só então: carregar a página não "salva" nada)
  const ultimoSalvo = useRef(JSON.stringify([progresso, respostas]));
  useEffect(() => {
    const serial = JSON.stringify([progresso, respostas]);
    if (serial === ultimoSalvo.current) return;
    ultimoSalvo.current = serial;
    gravar(CHAVE_PROGRESSO, progresso);
    gravar(CHAVE_QUIZ, respostas);
    setSalvoVisivel(true);
    const t = setTimeout(() => setSalvoVisivel(false), 2000);
    return () => clearTimeout(t);
  }, [progresso, respostas]);

  // Celebração: só quando o último módulo é concluído nesta visita
  const anterior = useRef(concluidos);
  useEffect(() => {
    const completou = anterior.current < TOTAL_MODULOS && concluidos === TOTAL_MODULOS;
    anterior.current = concluidos;
    if (!completou) return;
    setCelebrando(true);
    const t = setTimeout(() => setCelebrando(false), 9000);
    return () => clearTimeout(t);
  }, [concluidos]);

  const alternarModulo = useCallback((mod: string) => {
    setProgresso((p) => ({ ...p, [mod]: !p[mod] }));
  }, []);

  const concluirModulo = useCallback((mod: string) => {
    setProgresso((p) => (p[mod] ? p : { ...p, [mod]: true }));
  }, []);

  const definirResposta = useCallback((mod: string, pergunta: number, opcao: number, total: number) => {
    setRespostas((r) => {
      const atual = r[mod] ? [...r[mod]] : new Array<number | null>(total).fill(null);
      atual[pergunta] = opcao;
      return { ...r, [mod]: atual };
    });
  }, []);

  const limparQuiz = useCallback((mod: string) => {
    setRespostas((r) => {
      const { [mod]: _removido, ...resto } = r;
      return resto;
    });
  }, []);

  const resetarTudo = useCallback(() => {
    setProgresso({});
    setRespostas({});
    setCelebrando(false);
  }, []);

  const valor: ProgressoContexto = {
    progresso,
    respostas,
    concluidos,
    fracao,
    rank,
    animarRank: rank.label !== rankInicial.current,
    salvoVisivel,
    celebrando,
    alternarModulo,
    concluirModulo,
    definirResposta,
    limparQuiz,
    resetarTudo,
    fecharCelebracao: () => setCelebrando(false),
  };

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useProgresso(): ProgressoContexto {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error('useProgresso precisa estar dentro de <ProgressoProvider>');
  return ctx;
}
