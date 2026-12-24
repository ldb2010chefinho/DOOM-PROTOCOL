// O que o Doom diz no mapa. Ele é quem convoca, não o chefão: o inimigo são os invasores de Latvéria.
const POR_MODULO: Record<string, string> = {
  '01': 'Latvéria precisa de guardiões. Comece.',
  '01L': 'Monte seu laboratório. Treine aqui dentro.',
  '02': 'Conheça a máquina que você vai proteger.',
  '03': 'Quem domina o sistema guarda o reino.',
  '04': 'Os invasores chegam pela rede. Aprenda o caminho.',
  '05': 'Um guardião constrói as próprias ferramentas.',
  '06': 'Ensine o computador a vigiar com você.',
  '06H': 'Entenda o que entra pelos nossos portões.',
  '07': 'Feche as brechas antes que as encontrem.',
  '08': 'Teste as defesas, e só com autorização.',
  '09': 'O terminal é a sua armadura.',
  '10': 'Mostre o que consegue construir.',
  '11': 'Os registros do reino estão no banco.',
  '12': 'Guarde os segredos de Latvéria.',
  '13': 'O reino também vive na nuvem.',
  '14': 'Vigie. Latvéria não dorme.',
  '14R': 'Houve um ataque? Calma e método.',
  '14P': 'Desconfie da mensagem bonita demais.',
  '14W': 'Cada porta, uma chave. Cuide de quem as tem.',
  '15': 'Pense como o invasor para detê-lo.',
  '16': 'Registre seus feitos. O reino quer ver.',
  '17': 'Falta pouco para o conselho do trono.',
  '18': 'Ache a falha antes do inimigo.',
  '19': 'Dê a cada um só o acesso necessário.',
};
const ELOGIOS = ['Bom. O reino ficou mais seguro.', 'Latvéria notou o seu progresso.', 'Continue. O próximo posto é seu.'];

export function fala(mod: string, vez: number, prova: boolean, concluido: boolean) {
  if (concluido) return 'Latvéria está em boas mãos, conselheiro.';
  if (prova) return 'Audiência: mostre o que aprendeu.';
  if (vez > 0) return ELOGIOS[(vez - 1) % ELOGIOS.length];
  return POR_MODULO[mod] ?? POR_MODULO['01'];
}
