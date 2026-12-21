// Fonte única da lista de módulos (menu, índice, rodapé de navegação e busca).
// Para dar uma página própria a um módulo, preencha o campo `pagina`.
const MODULOS = [
  { num: "01", titulo: "Fundamentos de Cibersegurança", nivel: "Iniciante", classe: "", rotulo: "INICIANTE", pagina: "modulos/modulo-01.html" },
  { num: "02", titulo: "Hardware e Arquitetura", nivel: "Iniciante", classe: "", rotulo: "INICIANTE", pagina: null },
  { num: "03", titulo: "Sistemas Operacionais", nivel: "Iniciante", classe: "", rotulo: "INICIANTE", pagina: null },
  { num: "04", titulo: "Redes de Computadores", nivel: "Iniciante", classe: "", rotulo: "INICIANTE", pagina: null },
  { num: "05", titulo: "Programação para Segurança", nivel: "Intermediário", classe: "", rotulo: "INTERM", pagina: null },
  { num: "06", titulo: "Python Completo para Segurança", nivel: "Intermediário", classe: "", rotulo: "INTERM", pagina: null },
  { num: "07", titulo: "Segurança Web", nivel: "Intermediário", classe: "", rotulo: "INTERM", pagina: null },
  { num: "08", titulo: "Ethical Hacking e Pentest", nivel: "Interm → Avançado", classe: "danger", rotulo: "INTERM+", pagina: null },
  { num: "09", titulo: "Linux Avançado para Segurança", nivel: "Intermediário", classe: "", rotulo: "INTERM", pagina: null },
  { num: "10", titulo: "Programação (Projetos)", nivel: "Intermediário", classe: "", rotulo: "INTERM", pagina: null },
  { num: "11", titulo: "Banco de Dados e SQL", nivel: "Intermediário", classe: "", rotulo: "INTERM", pagina: null },
  { num: "12", titulo: "Criptografia Aplicada", nivel: "Interm → Avançado", classe: "danger", rotulo: "INTERM+", pagina: null },
  { num: "13", titulo: "Cloud Security", nivel: "Avançado", classe: "danger", rotulo: "AVANÇADO", pagina: null },
  { num: "14", titulo: "Blue Team e SOC", nivel: "Avançado", classe: "danger", rotulo: "AVANÇADO", pagina: null },
  { num: "15", titulo: "Red Team Avançado", nivel: "Avançado", classe: "danger", rotulo: "AVANÇADO", pagina: null },
  { num: "16", titulo: "Projetos Completos", nivel: "Profissional", classe: "gold", rotulo: "PROFIS", pagina: null },
  { num: "17", titulo: "Roadmap de Carreira", nivel: "Profissional", classe: "gold", rotulo: "PROFIS", pagina: null }
];
