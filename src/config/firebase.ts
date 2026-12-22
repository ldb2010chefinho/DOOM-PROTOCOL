// Dados públicos do projeto Firebase (Console → Configurações do projeto → Seus apps → Config).
// Eles identificam o projeto, não dão acesso: quem protege os dados é o firestore.rules.
// Enquanto for null, o site funciona sem conta e a página Conta não aparece.
interface ConfigFirebase { apiKey: string; authDomain: string; projectId: string; appId: string }

const PUBLICADO: ConfigFirebase | null = null;

// só nos testes: npm run build com VITE_EMULADOR=1 usa o emulador local, nunca o projeto real
export const EMULADOR = import.meta.env.VITE_EMULADOR === '1';

export const CONFIG: ConfigFirebase | null = EMULADOR
  ? { apiKey: 'demo', authDomain: 'demo-doom.firebaseapp.com', projectId: 'demo-doom', appId: 'demo' }
  : PUBLICADO;
