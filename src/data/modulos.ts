// Fonte única da lista de módulos (menu, índice, páginas, busca e progresso).
// O conteúdo de cada módulo fica em src/content/modNN.html.

export type ClasseTag = '' | 'danger' | 'gold';

export interface Modulo {
  num: string;            // "01", "01L" (laboratório), "02" ... "06", "06H" (HTTP), "07" ... "17"
  titulo: string;         // título curto (cards do índice)
  curto: string;          // nome de uma ou duas palavras (menu lateral)
  tituloCompleto: string; // título da página ("Módulo 01 — ...")
  nivel: string;          // texto da etiqueta
  classe: ClasseTag | string; // variação visual da etiqueta
  rotulo: string;         // etiqueta curta na barra lateral
  tempo: string;          // tempo estimado de estudo
}

export const MODULOS: Modulo[] = [
  { num: "01", curto: "Fundamentos", titulo: "Fundamentos de Cibersegurança", tituloCompleto: "Módulo 01 — Fundamentos de Cibersegurança", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~40 min" },
  { num: "01L", curto: "Laboratório", titulo: "Monte seu Laboratório", tituloCompleto: "Módulo 01L — Monte seu Laboratório", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~90 min" },
  { num: "02", curto: "Hardware", titulo: "Hardware e Arquitetura", tituloCompleto: "Módulo 02 — Hardware e Arquitetura", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~25 min" },
  { num: "03", curto: "Sistemas", titulo: "Sistemas Operacionais", tituloCompleto: "Módulo 03 — Sistemas Operacionais", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~50 min" },
  { num: "04", curto: "Redes", titulo: "Redes de Computadores", tituloCompleto: "Módulo 04 — Redes de Computadores", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~50 min" },
  { num: "05", curto: "Programação", titulo: "Programação para Segurança", tituloCompleto: "Módulo 05 — Programação para Segurança", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~20 min" },
  { num: "06", curto: "Python", titulo: "Python Completo para Segurança", tituloCompleto: "Módulo 06 — Python Completo para Segurança", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~90 min" },
  { num: "06H", curto: "HTTP", titulo: "Como a Web Funciona: HTTP", tituloCompleto: "Módulo 06H — Como a Web Funciona: HTTP", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~50 min" },
  { num: "07", curto: "Segurança web", titulo: "Segurança Web", tituloCompleto: "Módulo 07 — Segurança Web", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~55 min" },
  { num: "08", curto: "Pentest", titulo: "Ethical Hacking e Pentest", tituloCompleto: "Módulo 08 — Ethical Hacking e Pentest", nivel: "Interm → Avançado", classe: "danger", rotulo: "Interm.+", tempo: "~65 min" },
  { num: "09", curto: "Linux", titulo: "Linux Avançado para Segurança", tituloCompleto: "Módulo 09 — Linux Avançado para Segurança", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~45 min" },
  { num: "10", curto: "Projetos", titulo: "Programação (Projetos)", tituloCompleto: "Módulo 10 — Projetos Práticos de Programação", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~110 min" },
  { num: "11", curto: "SQL", titulo: "Banco de Dados e SQL", tituloCompleto: "Módulo 11 — Banco de Dados & SQL", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~50 min" },
  { num: "12", curto: "Criptografia", titulo: "Criptografia Aplicada", tituloCompleto: "Módulo 12 — Criptografia Aplicada", nivel: "Interm → Avançado", classe: "danger", rotulo: "Interm.+", tempo: "~45 min" },
  { num: "13", curto: "Nuvem", titulo: "Cloud Security", tituloCompleto: "Módulo 13 — Cloud Security", nivel: "Avançado", classe: "danger", rotulo: "Avançado", tempo: "~45 min" },
  { num: "14", curto: "SOC", titulo: "Blue Team e SOC", tituloCompleto: "Módulo 14 — Blue Team & SOC", nivel: "Avançado", classe: "danger", rotulo: "Avançado", tempo: "~40 min" },
  { num: "14R", curto: "Incidentes", titulo: "Resposta a Incidentes", tituloCompleto: "Módulo 14R — Resposta a Incidentes", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~30 min" },
  { num: "14P", curto: "Phishing", titulo: "Phishing e E-mail", tituloCompleto: "Módulo 14P — Phishing e E-mail", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~30 min" },
  { num: "14W", curto: "Windows e AD", titulo: "Windows e Active Directory", tituloCompleto: "Módulo 14W — Windows e Active Directory", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~35 min" },
  { num: "15", curto: "Red Team", titulo: "Red Team Avançado", tituloCompleto: "Módulo 15 — Red Team Avançado", nivel: "Avançado", classe: "danger", rotulo: "Avançado", tempo: "~40 min" },
  { num: "16", curto: "Portfólio", titulo: "Projetos Completos", tituloCompleto: "Módulo 16 — Projetos Completos (Checklist Profissional)", nivel: "Profissional", classe: "gold", rotulo: "Profis.", tempo: "~15 min" },
  { num: "17", curto: "Carreira", titulo: "Roadmap de Carreira", tituloCompleto: "Módulo 17 — Roadmap de Carreira", nivel: "Profissional", classe: "gold", rotulo: "Profis.", tempo: "~25 min" },
  { num: "18", curto: "Vulnerabilidades", titulo: "Vulnerabilidades e GRC", tituloCompleto: "Módulo 18 — Vulnerabilidades e GRC", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~30 min" },
  { num: "19", curto: "IAM e IA", titulo: "Identidade e Segurança em IA", tituloCompleto: "Módulo 19 — Identidade e Segurança em IA", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~25 min" }
];

export const TOTAL_MODULOS = MODULOS.length;

export const RESUMO = {
  titulo: "Glossário",
  tag: "Credencial de Segurança",
};
