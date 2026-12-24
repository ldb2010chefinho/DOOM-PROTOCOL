import { useSyncExternalStore } from 'react';
import { CONFIG } from '../config/firebase';
import { CAMPOS, mesclar, mesmoPacote, type Pacote } from './mesclar';

// Conta opcional: o localStorage continua sendo a fonte do site; aqui ele é combinado com a nuvem.
export const TEM_CONTA = CONFIG !== null;
const chave = (c: string) => `doomProtocol.${c}.v1`;
const CHAVE_CONTA = chave('conta'); // { uid, base }: de quem é este aparelho e o último estado combinado

export interface Conta {
  estado: 'fora' | 'carregando' | 'dentro';
  pronto: boolean;      // o Firebase já foi baixado (o botão de entrar depende disso)
  nome: string;
  email: string;
  aviso: string;
  salvo: Date | null;   // última vez que combinou com a nuvem
  versao: number;       // sobe quando chega progresso de outro aparelho: a tela é remontada
}

let conta: Conta = { estado: 'fora', pronto: false, nome: '', email: '', aviso: '', salvo: null, versao: 0 };
const ouvintes = new Set<() => void>();
function mudar(parte: Partial<Conta>) {
  conta = { ...conta, ...parte };
  ouvintes.forEach((f) => f());
}
export const useConta = () => useSyncExternalStore((f) => { ouvintes.add(f); return () => { ouvintes.delete(f); }; }, () => conta);

function lerLocal(): Pacote {
  const p: Pacote = {};
  for (const c of CAMPOS) {
    const v = localStorage.getItem(chave(c));
    if (v !== null && v !== '{}' && v !== '[]') p[c] = v;
  }
  return p;
}
function gravarLocal(p: Pacote) {
  for (const c of CAMPOS) {
    // "aprovados" vazio precisa existir: sem ele o site refaz a migração antiga
    if (p[c] === undefined && c === 'aprovados') localStorage.setItem(chave(c), '{}');
    else if (p[c] === undefined) localStorage.removeItem(chave(c));
    else localStorage.setItem(chave(c), p[c]);
  }
}
function lerConta(): { uid: string; base: Pacote } | null {
  try { return JSON.parse(localStorage.getItem(CHAVE_CONTA) ?? 'null'); } catch { return null; }
}

type Sdk = typeof import('./sdk');
let sdk: Promise<Sdk> | null = null;
let uid: string | null = null;
let fila: Promise<unknown> = Promise.resolve();
let enviado = '';

const naHome = () => /^#?\/?(conta|perfil|trilhas|missao)?$/.test(window.location.hash);

/** Combina aparelho e nuvem. O que veio de fora só entra na tela inicial ou na conta, para não interromper uma lição. */
function combinar(): Promise<boolean> {
  const vez = fila.then(async () => {
    if (!sdk || !uid) return false;
    const dono = uid;
    try {
      const base = lerConta()?.base ?? {};
      const local = lerLocal();
      const junto = await (await sdk).trocar(dono, (nuvem) => mesclar(base, local, nuvem));
      if (uid !== dono) return false;
      enviado = JSON.stringify(local);
      // se algo foi feito durante a espera, a próxima rodada cuida disso
      const parado = mesmoPacote(lerLocal(), local);
      if (parado && mesmoPacote(junto, local)) localStorage.setItem(CHAVE_CONTA, JSON.stringify({ uid: dono, base: junto }));
      else if (parado && naHome()) {
        gravarLocal(junto);
        localStorage.setItem(CHAVE_CONTA, JSON.stringify({ uid: dono, base: junto }));
        enviado = JSON.stringify(lerLocal());
        mudar({ versao: conta.versao + 1 });
      }
      mudar({ salvo: new Date(), aviso: '' });
      return true;
    } catch {
      mudar({ aviso: 'Não consegui falar com a nuvem. Seu progresso está salvo neste aparelho, e tento de novo depois.' });
      return false;
    }
  });
  fila = vez;
  return vez;
}

/** Baixa o Firebase e passa a acompanhar a sessão. Chamado ao abrir a página Conta ou se este aparelho já entrou antes. */
export function ligar() {
  if (!TEM_CONTA || sdk) return;
  sdk = import('./sdk');
  sdk.then((s) => {
    s.observar((u) => {
      uid = u?.uid ?? null;
      if (!u) { mudar({ pronto: true, estado: 'fora', nome: '', email: '', salvo: null }); return; }
      const antes = lerConta();
      if (antes && antes.uid !== u.uid) {
        // o aparelho guardava o progresso de outra pessoa
        if (!window.confirm('Este aparelho tem progresso de outra conta. Juntar com a sua? "Cancelar" usa só o da sua conta.')) gravarLocal({});
        localStorage.removeItem(CHAVE_CONTA);
      }
      mudar({ pronto: true, estado: 'dentro', nome: u.displayName ?? '', email: u.email ?? '' });
      void combinar();
    });
  }).catch(() => {
    sdk = null;
    mudar({ aviso: 'Não consegui carregar o login. Confira a internet e abra esta página de novo.' });
  });
}

if (TEM_CONTA) {
  if (lerConta()) ligar();
  // envia quando algo mudou; busca ao voltar para a aba
  const mudou = () => !!uid && JSON.stringify(lerLocal()) !== enviado;
  setInterval(() => { if (mudou()) void combinar(); }, 5000);
  let visto = Date.now();
  document.addEventListener('visibilitychange', () => {
    if (!uid) return;
    if (mudou() || (!document.hidden && Date.now() - visto > 30000)) { visto = Date.now(); void combinar(); }
  });
  window.addEventListener('online', () => { if (uid) void combinar(); });
  window.addEventListener('hashchange', () => { if (uid && naHome()) void combinar(); });
}

export async function entrar() {
  if (!sdk) return;
  mudar({ estado: 'carregando', aviso: '' });
  try {
    await (await sdk).entrarGoogle();
  } catch (e) {
    const codigo = (e as { code?: string }).code ?? '';
    const desistiu = codigo.includes('popup-closed') || codigo.includes('cancelled-popup');
    mudar({
      estado: 'fora',
      aviso: desistiu ? '' : codigo.includes('popup-blocked')
        ? 'O navegador bloqueou a janela do Google. Permita janelas para este site e tente de novo.'
        : 'Não consegui entrar. Confira a internet e tente de novo.',
    });
  }
}

/** Sai e limpa este aparelho, mas só depois de garantir que tudo foi para a nuvem */
export async function sair() {
  if (!sdk || !(await combinar())) return;
  if (JSON.stringify(lerLocal()) !== enviado && !(await combinar())) return;
  uid = null;
  await (await sdk).sairGoogle();
  gravarLocal({});
  localStorage.removeItem(CHAVE_CONTA);
  mudar({ versao: conta.versao + 1 });
}

/** Apaga a conta e a cópia da nuvem; o progresso deste aparelho fica */
export async function apagarConta() {
  if (!sdk) return;
  const dono = uid;
  uid = null; // nada é enviado enquanto apaga
  await fila;
  try {
    await (await sdk).apagarTudo();
    localStorage.removeItem(CHAVE_CONTA);
    mudar({ aviso: 'Conta apagada. O progresso continua só neste aparelho.' });
  } catch {
    uid = dono;
    mudar({ aviso: 'A conta não foi apagada por completo. Tente de novo.' });
  }
}
