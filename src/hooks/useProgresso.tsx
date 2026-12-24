import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { TOTAL_MODULOS } from '../data/modulos';
import { obterRank, type Rank } from '../lib/ranks';
import { quizData } from '../data/quiz';
import { CHAVE_REVISAO } from '../lib/revisao';
import { CHAVE_PREMIOS } from '../lib/premios';

// Mesmas chaves do site antigo: quem já tinha progresso salvo não perde nada.
const CHAVE_PROGRESSO = 'doomProtocol.progressoModulos.v1';
const CHAVE_QUIZ = 'doomProtocol.quizAnswers.v1';
const CHAVE_APROVADOS = 'doomProtocol.aprovados.v1';
const CHAVE_LICOES = 'doomProtocol.licoes.v1';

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
  progresso: Progresso; // módulos marcados como lidos
  aprovados: Progresso; // módulos com o quiz aprovado
  totalAprovados: number;
  licoes: Progresso; // lições curtas concluídas
  respostas: Respostas;
  concluidos: number;
  fracao: number;
  rank: Rank;
  animarRank: boolean; // true depois que o título mudou nesta visita
  salvoVisivel: boolean;
  alternarModulo: (mod: string) => void;
  aprovarModulo: (mod: string) => void;
  definirResposta: (mod: string, pergunta: number, opcao: number, total: number) => void;
  limparQuiz: (mod: string) => void;
  concluirLicao: (id: string) => void;
  resetarTudo: () => void;
}

const Contexto = createContext<ProgressoContexto | null>(null);

// Quem passou no quiz antigo (2 perguntas) continua aprovado
function lerAprovados(): Progresso {
  try {
    if (localStorage.getItem(CHAVE_APROVADOS) !== null) return ler<Progresso>(CHAVE_APROVADOS);
  } catch {
    return {};
  }
  const respostas = ler<Respostas>(CHAVE_QUIZ);
  const antigos: Progresso = {};
  for (const [mod, marcadas] of Object.entries(respostas)) {
    // módulos 16 e 17 trocaram as perguntas antigas, então vale o "lido" salvo
    const trocou = mod === '16' || mod === '17';
    const passou = trocou
      ? ler<Progresso>(CHAVE_PROGRESSO)[mod] && marcadas.length === 2
      : [0, 1].every((i) => marcadas[i] === quizData[mod]?.[i].correct);
    if (passou) antigos[mod] = true;
  }
  gravar(CHAVE_APROVADOS, antigos);
  return antigos;
}

export function ProgressoProvider({ children }: { children: ReactNode }) {
  const [progresso, setProgresso] = useState<Progresso>(() => ler<Progresso>(CHAVE_PROGRESSO));
  const [respostas, setRespostas] = useState<Respostas>(() => ler<Respostas>(CHAVE_QUIZ));
  const [aprovados, setAprovados] = useState<Progresso>(lerAprovados);
  const [licoes, setLicoes] = useState<Progresso>(() => ler<Progresso>(CHAVE_LICOES));
  const [salvoVisivel, setSalvoVisivel] = useState(false);

  const concluidos = useMemo(() => Object.values(progresso).filter(Boolean).length, [progresso]);
  const totalAprovados = useMemo(() => Object.values(aprovados).filter(Boolean).length, [aprovados]);
  const fracao = concluidos / TOTAL_MODULOS;
  const rank = obterRank(totalAprovados / TOTAL_MODULOS); // o título vem dos quizzes, não da leitura
  const rankInicial = useRef(rank.label);

  // Salva quando algo muda (e só então: carregar a página não "salva" nada)
  const ultimoSalvo = useRef(JSON.stringify([progresso, respostas, aprovados]));
  useEffect(() => {
    const serial = JSON.stringify([progresso, respostas, aprovados]);
    if (serial === ultimoSalvo.current) return;
    ultimoSalvo.current = serial;
    gravar(CHAVE_PROGRESSO, progresso);
    gravar(CHAVE_QUIZ, respostas);
    // grava mesmo vazio, para a migração não repetir
    try { localStorage.setItem(CHAVE_APROVADOS, JSON.stringify(aprovados)); } catch { /* só em memória */ }
    setSalvoVisivel(true);
    const t = setTimeout(() => setSalvoVisivel(false), 2000);
    return () => clearTimeout(t);
  }, [progresso, respostas, aprovados]);

  const concluirLicao = useCallback((id: string) => {
    setLicoes((l) => {
      const novo = { ...l, [id]: true };
      gravar(CHAVE_LICOES, novo);
      return novo;
    });
  }, []);

  const alternarModulo = useCallback((mod: string) => {
    setProgresso((p) => ({ ...p, [mod]: !p[mod] }));
  }, []);

  const aprovarModulo = useCallback((mod: string) => {
    setProgresso((p) => (p[mod] ? p : { ...p, [mod]: true }));
    setAprovados((a) => (a[mod] ? a : { ...a, [mod]: true }));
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
    setAprovados({});
    setLicoes({});
    gravar(CHAVE_LICOES, {});
    try { localStorage.removeItem(CHAVE_REVISAO); localStorage.removeItem(CHAVE_PREMIOS); } catch { /* nada a apagar */ }
  }, []);

  const valor: ProgressoContexto = {
    progresso,
    aprovados,
    totalAprovados,
    licoes,
    respostas,
    concluidos,
    fracao,
    rank,
    animarRank: rank.label !== rankInicial.current,
    salvoVisivel,
    alternarModulo,
    aprovarModulo,
    definirResposta,
    limparQuiz,
    concluirLicao,
    resetarTudo,
  };

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useProgresso(): ProgressoContexto {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error('useProgresso precisa estar dentro de <ProgressoProvider>');
  return ctx;
}
