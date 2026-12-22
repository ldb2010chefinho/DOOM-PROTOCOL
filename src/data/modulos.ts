// Fonte única da lista de módulos (menu, índice, páginas, busca e progresso).
// O conteúdo de cada módulo fica em src/content/modNN.html.

export type ClasseTag = '' | 'danger' | 'gold';

export interface Modulo {
  num: string;            // "01", "01L" (laboratório), "02" ... "06", "06H" (HTTP), "07" ... "17"
  titulo: string;         // título curto (cards do índice)
  tituloCompleto: string; // título da página ("Módulo 01 — ...")
  nivel: string;          // texto da etiqueta
  classe: ClasseTag | string; // variação visual da etiqueta
  rotulo: string;         // etiqueta curta na barra lateral
  tempo: string;          // tempo estimado de estudo
}

export const MODULOS: Modulo[] = [
  { num: "01", titulo: "Fundamentos de Cibersegurança", tituloCompleto: "Módulo 01 — Fundamentos de Cibersegurança", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~40 min" },
  { num: "01L", titulo: "Monte seu Laboratório", tituloCompleto: "Módulo 01L — Monte seu Laboratório", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~90 min" },
  { num: "02", titulo: "Hardware e Arquitetura", tituloCompleto: "Módulo 02 — Hardware e Arquitetura", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~25 min" },
  { num: "03", titulo: "Sistemas Operacionais", tituloCompleto: "Módulo 03 — Sistemas Operacionais", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~50 min" },
  { num: "04", titulo: "Redes de Computadores", tituloCompleto: "Módulo 04 — Redes de Computadores", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~50 min" },
  { num: "05", titulo: "Programação para Segurança", tituloCompleto: "Módulo 05 — Programação para Segurança", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~20 min" },
  { num: "06", titulo: "Python Completo para Segurança", tituloCompleto: "Módulo 06 — Python Completo para Segurança", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~90 min" },
  { num: "06H", titulo: "Como a Web Funciona: HTTP", tituloCompleto: "Módulo 06H — Como a Web Funciona: HTTP", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~50 min" },
  { num: "07", titulo: "Segurança Web", tituloCompleto: "Módulo 07 — Segurança Web", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~55 min" },
  { num: "08", titulo: "Ethical Hacking e Pentest", tituloCompleto: "Módulo 08 — Ethical Hacking e Pentest", nivel: "Interm → Avançado", classe: "danger", rotulo: "Interm.+", tempo: "~65 min" },
  { num: "09", titulo: "Linux Avançado para Segurança", tituloCompleto: "Módulo 09 — Linux Avançado para Segurança", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~45 min" },
  { num: "10", titulo: "Programação (Projetos)", tituloCompleto: "Módulo 10 — Projetos Práticos de Programação", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~110 min" },
  { num: "11", titulo: "Banco de Dados e SQL", tituloCompleto: "Modulo 11 — Banco de Dados & SQL", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~50 min" },
  { num: "12", titulo: "Criptografia Aplicada", tituloCompleto: "Modulo 12 — Criptografia Aplicada", nivel: "Interm → Avançado", classe: "danger", rotulo: "Interm.+", tempo: "~45 min" },
  { num: "13", titulo: "Cloud Security", tituloCompleto: "Módulo 13 — Cloud Security", nivel: "Avançado", classe: "danger", rotulo: "Avançado", tempo: "~45 min" },
  { num: "14", titulo: "Blue Team e SOC", tituloCompleto: "Módulo 14 — Blue Team & SOC", nivel: "Avançado", classe: "danger", rotulo: "Avançado", tempo: "~40 min" },
  { num: "15", titulo: "Red Team Avançado", tituloCompleto: "Módulo 15 — Red Team Avançado", nivel: "Avançado", classe: "danger", rotulo: "Avançado", tempo: "~40 min" },
  { num: "16", titulo: "Projetos Completos", tituloCompleto: "Módulo 16 — Projetos Completos (Checklist Profissional)", nivel: "Profissional", classe: "gold", rotulo: "Profis.", tempo: "~15 min" },
  { num: "17", titulo: "Roadmap de Carreira", tituloCompleto: "Módulo 17 — Roadmap de Carreira", nivel: "Profissional", classe: "gold", rotulo: "Profis.", tempo: "~25 min" }
];

export const TOTAL_MODULOS = MODULOS.length;

export const RESUMO = {
  titulo: "Resumão Final — Glossário de Operações",
  tag: "Credencial de Segurança",
};
