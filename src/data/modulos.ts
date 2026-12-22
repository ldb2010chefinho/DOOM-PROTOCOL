// Fonte única da lista de módulos (menu, índice, páginas, busca e progresso).
// O conteúdo de cada módulo fica em src/content/modNN.html.

export type ClasseTag = '' | 'danger' | 'gold';

export interface Modulo {
  num: string;            // identificador fixo (endereço e progresso salvo); não aparece na tela
  titulo: string;         // título curto (cards do índice)
  curto: string;          // nome de uma ou duas palavras (menu lateral)
  tituloCompleto: string; // título da página (sem código)
  nivel: string;          // texto da etiqueta
  classe: ClasseTag | string; // variação visual da etiqueta
  rotulo: string;         // etiqueta curta na barra lateral
  tempo: string;          // tempo estimado de estudo
}

export const MODULOS: Modulo[] = [
  { num: "01", curto: "Fundamentos", titulo: "Fundamentos de Cibersegurança", tituloCompleto: "Fundamentos de Cibersegurança", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~40 min" },
  { num: "01L", curto: "Laboratório", titulo: "Monte seu Laboratório", tituloCompleto: "Monte seu Laboratório", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~90 min" },
  { num: "02", curto: "Hardware", titulo: "Hardware e Arquitetura", tituloCompleto: "Hardware e Arquitetura", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~25 min" },
  { num: "03", curto: "Sistemas", titulo: "Sistemas Operacionais", tituloCompleto: "Sistemas Operacionais", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~50 min" },
  { num: "04", curto: "Redes", titulo: "Redes de Computadores", tituloCompleto: "Redes de Computadores", nivel: "Iniciante", classe: "", rotulo: "Iniciante", tempo: "~50 min" },
  { num: "05", curto: "Programação", titulo: "Programação para Segurança", tituloCompleto: "Programação para Segurança", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~20 min" },
  { num: "06", curto: "Python", titulo: "Python Completo para Segurança", tituloCompleto: "Python Completo para Segurança", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~90 min" },
  { num: "06H", curto: "HTTP", titulo: "Como a Web Funciona: HTTP", tituloCompleto: "Como a Web Funciona: HTTP", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~50 min" },
  { num: "07", curto: "Segurança web", titulo: "Segurança Web", tituloCompleto: "Segurança Web", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~55 min" },
  { num: "08", curto: "Pentest", titulo: "Ethical Hacking e Pentest", tituloCompleto: "Ethical Hacking e Pentest", nivel: "Interm → Avançado", classe: "danger", rotulo: "Interm.+", tempo: "~65 min" },
  { num: "09", curto: "Linux", titulo: "Linux Avançado para Segurança", tituloCompleto: "Linux Avançado para Segurança", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~45 min" },
  { num: "10", curto: "Projetos", titulo: "Programação (Projetos)", tituloCompleto: "Projetos Práticos de Programação", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~110 min" },
  { num: "11", curto: "SQL", titulo: "Banco de Dados e SQL", tituloCompleto: "Banco de Dados & SQL", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~50 min" },
  { num: "12", curto: "Criptografia", titulo: "Criptografia Aplicada", tituloCompleto: "Criptografia Aplicada", nivel: "Interm → Avançado", classe: "danger", rotulo: "Interm.+", tempo: "~45 min" },
  { num: "13", curto: "Nuvem", titulo: "Cloud Security", tituloCompleto: "Cloud Security", nivel: "Avançado", classe: "danger", rotulo: "Avançado", tempo: "~45 min" },
  { num: "14", curto: "SOC", titulo: "Blue Team e SOC", tituloCompleto: "Blue Team & SOC", nivel: "Avançado", classe: "danger", rotulo: "Avançado", tempo: "~40 min" },
  { num: "14R", curto: "Incidentes", titulo: "Resposta a Incidentes", tituloCompleto: "Resposta a Incidentes", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~30 min" },
  { num: "14P", curto: "Phishing", titulo: "Phishing e E-mail", tituloCompleto: "Phishing e E-mail", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~30 min" },
  { num: "14W", curto: "Windows e AD", titulo: "Windows e Active Directory", tituloCompleto: "Windows e Active Directory", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~35 min" },
  { num: "15", curto: "Red Team", titulo: "Red Team Avançado", tituloCompleto: "Red Team Avançado", nivel: "Avançado", classe: "danger", rotulo: "Avançado", tempo: "~40 min" },
  { num: "16", curto: "Portfólio", titulo: "Projetos Completos", tituloCompleto: "Projetos Completos (Checklist Profissional)", nivel: "Profissional", classe: "gold", rotulo: "Profis.", tempo: "~15 min" },
  { num: "17", curto: "Carreira", titulo: "Roadmap de Carreira", tituloCompleto: "Roadmap de Carreira", nivel: "Profissional", classe: "gold", rotulo: "Profis.", tempo: "~25 min" },
  { num: "18", curto: "Vulnerabilidades", titulo: "Vulnerabilidades e GRC", tituloCompleto: "Vulnerabilidades e GRC", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~30 min" },
  { num: "19", curto: "IAM e IA", titulo: "Identidade e Segurança em IA", tituloCompleto: "Identidade e Segurança em IA", nivel: "Intermediário", classe: "", rotulo: "Interm.", tempo: "~25 min" }
];

export const TOTAL_MODULOS = MODULOS.length;

export const RESUMO = {
  titulo: "Glossário",
  tag: "Credencial de Segurança",
};
