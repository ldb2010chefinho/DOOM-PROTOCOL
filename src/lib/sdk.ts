// Tudo do Firebase fica neste arquivo, baixado só por quem usa conta.
import { initializeApp } from 'firebase/app';
import {
  connectAuthEmulator, deleteUser, getAuth, GoogleAuthProvider, onAuthStateChanged, reauthenticateWithPopup,
  signInWithCredential, signInWithPopup, signOut, type User,
} from 'firebase/auth';
import { connectFirestoreEmulator, deleteDoc, doc, getFirestore, runTransaction, serverTimestamp } from 'firebase/firestore/lite';
import { CONFIG, EMULADOR } from '../config/firebase';
import { CAMPOS, type Pacote } from './mesclar';

const app = initializeApp(CONFIG!);
const auth = getAuth(app);
const banco = getFirestore(app);
auth.languageCode = 'pt-BR';
if (EMULADOR) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(banco, '127.0.0.1', 8085);
}

export const observar = (f: (u: User | null) => void) => onAuthStateChanged(auth, f);

export function entrarGoogle() {
  if (EMULADOR) {
    const quem = localStorage.getItem('emulador.quem') ?? 'ana';
    return signInWithCredential(auth, GoogleAuthProvider.credential(JSON.stringify({ sub: quem, email: `${quem}@exemplo.test`, name: quem })));
  }
  return signInWithPopup(auth, new GoogleAuthProvider());
}

export const sairGoogle = () => signOut(auth);

/** Lê a nuvem, junta com `juntar` e grava, tudo numa transação: dois aparelhos ao mesmo tempo não se atropelam */
export function trocar(uid: string, juntar: (nuvem: Pacote) => Pacote): Promise<Pacote> {
  const ref = doc(banco, 'progresso', uid);
  return runTransaction(banco, async (t) => {
    const dados = (await t.get(ref)).data() ?? {};
    const nuvem: Pacote = {};
    for (const c of CAMPOS) if (typeof dados[c] === 'string') nuvem[c] = dados[c];
    const junto = juntar(nuvem);
    if (CAMPOS.some((c) => junto[c] !== nuvem[c])) t.set(ref, { ...junto, atualizado: serverTimestamp() });
    return junto;
  });
}

export async function apagarTudo() {
  const u = auth.currentUser!;
  // o Google pede para confirmar quem é antes de apagar; fazer isto primeiro evita apagar pela metade
  if (!EMULADOR) await reauthenticateWithPopup(u, new GoogleAuthProvider());
  await deleteDoc(doc(banco, 'progresso', u.uid));
  await deleteUser(u);
}
