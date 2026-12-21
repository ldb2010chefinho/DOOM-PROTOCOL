// Fonte única da lista de módulos (menu, índice, páginas, busca e progresso).
// O conteúdo de cada módulo fica em src/content/modNN.html.

export type ClasseTag = '' | 'danger' | 'gold';

export interface Modulo {
  num: string;            // "01" ... "17"
  titulo: string;         // título curto (cards do índice)
  tituloCompleto: string; // título da página ("Módulo 01 — ...")
  nivel: string;          // texto da etiqueta
  classe: ClasseTag | string; // variação visual da etiqueta
  rotulo: string;         // etiqueta curta na barra lateral
  tempo: string;          // tempo estimado de estudo
}

export const MODULOS: Modulo[] = [
  { num: "01", titulo: "Fundamentos de Cibersegurança", tituloCompleto: "Módulo 01 — Fundamentos de Cibersegurança", nivel: "Iniciante", classe: "", rotulo: "INICIANTE", tempo: "~40 min" },
  { num: "02", titulo: "Hardware e Arquitetura", tituloCompleto: "Módulo 02 — Hardware e Arquitetura", nivel: "Iniciante", classe: "", rotulo: "INICIANTE", tempo: "~25 min" },
  { num: "03", titulo: "Sistemas Operacionais", tituloCompleto: "Módulo 03 — Sistemas Operacionais", nivel: "Iniciante", classe: "", rotulo: "INICIANTE", tempo: "~50 min" },
  { num: "04", titulo: "Redes de Computadores", tituloCompleto: "Módulo 04 — Redes de Computadores", nivel: "Iniciante", classe: "", rotulo: "INICIANTE", tempo: "~50 min" },
  { num: "05", titulo: "Programação para Segurança", tituloCompleto: "Módulo 05 — Programacao para Seguranca", nivel: "Intermediário", classe: "", rotulo: "INTERM", tempo: "~20 min" },
  { num: "06", titulo: "Python Completo para Segurança", tituloCompleto: "Módulo 06 — Python Completo para Seguranca", nivel: "Intermediário", classe: "", rotulo: "INTERM", tempo: "~90 min" },
  { num: "07", titulo: "Segurança Web", tituloCompleto: "Módulo 07 — Seguranca Web", nivel: "Intermediário", classe: "", rotulo: "INTERM", tempo: "~55 min" },
  { num: "08", titulo: "Ethical Hacking e Pentest", tituloCompleto: "Módulo 08 — Ethical Hacking e Pentest", nivel: "Interm → Avançado", classe: "danger", rotulo: "INTERM+", tempo: "~65 min" },
  { num: "09", titulo: "Linux Avançado para Segurança", tituloCompleto: "Módulo 09 — Linux Avancado para Seguranca", nivel: "Intermediário", classe: "", rotulo: "INTERM", tempo: "~45 min" },
  { num: "10", titulo: "Programação (Projetos)", tituloCompleto: "Módulo 10 — Projetos Praticos de Programacao", nivel: "Intermediário", classe: "", rotulo: "INTERM", tempo: "~110 min" },
  { num: "11", titulo: "Banco de Dados e SQL", tituloCompleto: "Modulo 11 — Banco de Dados & SQL", nivel: "Intermediário", classe: "", rotulo: "INTERM", tempo: "~50 min" },
  { num: "12", titulo: "Criptografia Aplicada", tituloCompleto: "Modulo 12 — Criptografia Aplicada", nivel: "Interm → Avançado", classe: "danger", rotulo: "INTERM+", tempo: "~45 min" },
  { num: "13", titulo: "Cloud Security", tituloCompleto: "Módulo 13 — Cloud Security", nivel: "Avançado", classe: "danger", rotulo: "AVANÇADO", tempo: "~45 min" },
  { num: "14", titulo: "Blue Team e SOC", tituloCompleto: "Módulo 14 — Blue Team & SOC", nivel: "Avançado", classe: "danger", rotulo: "AVANÇADO", tempo: "~40 min" },
  { num: "15", titulo: "Red Team Avançado", tituloCompleto: "Módulo 15 — Red Team Avançado", nivel: "Avançado", classe: "danger", rotulo: "AVANÇADO", tempo: "~40 min" },
  { num: "16", titulo: "Projetos Completos", tituloCompleto: "Módulo 16 — Projetos Completos (Checklist Profissional)", nivel: "Profissional", classe: "gold", rotulo: "PROFIS", tempo: "~15 min" },
  { num: "17", titulo: "Roadmap de Carreira", tituloCompleto: "Módulo 17 — Roadmap de Carreira", nivel: "Profissional", classe: "gold", rotulo: "PROFIS", tempo: "~25 min" }
];

export const TOTAL_MODULOS = MODULOS.length;

export const RESUMO = {
  titulo: "Resumão Final — Glossário de Operações",
  tag: "Credencial de Segurança",
};
