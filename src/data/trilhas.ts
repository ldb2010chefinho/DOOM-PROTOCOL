import base from '../assets/pixel/trilha-base.png';
import web from '../assets/pixel/trilha-web.png';
import ataque from '../assets/pixel/trilha-ataque.png';
import defesa from '../assets/pixel/trilha-defesa.png';

export interface Trilha { id: string; nome: string; frase: string; imagem: string; modulos: string[] }

export const TRILHAS: Trilha[] = [
  { id: 'base', nome: 'Começo', frase: 'Computador, sistema e rede', imagem: base, modulos: ['01', '02', '03', '04', '05'] },
  { id: 'web', nome: 'Web e código', frase: 'Python, HTTP, SQL e projetos', imagem: web, modulos: ['06', '06H', '07', '11', '10'] },
  { id: 'ataque', nome: 'Ataque autorizado', frase: 'Pentest, Linux e cripto', imagem: ataque, modulos: ['01L', '08', '09', '12', '15'] },
  { id: 'defesa', nome: 'Defesa e carreira', frase: 'Nuvem, SOC e emprego', imagem: defesa, modulos: ['13', '14', '14R', '14P', '14W', '18', '19', '16', '17'] },
];
