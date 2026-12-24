import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { RESUMO } from '../data/modulos';
import { obterConteudo } from '../lib/conteudo';
import { licoesDe } from '../data/licoes';
import { modulo } from '../lib/ordem';
import { useProgresso } from '../hooks/useProgresso';
import Paisagem from '../components/Paisagem';

// Onde cada termo é estudado: uma lição, ou o módulo inteiro
const ONDE: Record<string, string> = {
  CIA: '01-1', LGPD: '01-2', SOC: '01-3', '2FA/MFA': '01-5', VPN: '01-5', SIEM: '14-1',
  'IDS/IPS': '14', WAF: '07', DLP: '14', IAM: '13', SAST: '07', DAST: '07', CVE: '18', CVSS: '18',
  TTL: '04', MTU: '04', ACL: '04', RBAC: '13', PoC: '08', RCE: '07', 'LFI/RFI': '07',
};

export default function Glossario() {
  const { aprovados, licoes } = useProgresso();
  useEffect(() => { document.title = 'Glossário | DOOM PROTOCOL'; }, []);
  // a lista continua em src/content/resumo.html, que a busca também usa
  const termos = useMemo(() => [...new DOMParser().parseFromString(obterConteudo('resumo'), 'text/html').querySelectorAll('tbody tr')]
    .map((tr) => [...tr.querySelectorAll('td')].map((td) => td.textContent ?? '')), []);

  const lista = termos.map(([sigla, significado]) => {
    const onde = ONDE[sigla];
    const mod = onde?.split('-')[0];
    const todas = mod ? licoesDe(mod) : [];
    const aberto = !onde || !!aprovados[mod!] || (onde.includes('-') ? !!licoes[onde] : todas.length > 0 && todas.every((l) => licoes[l.id]));
    return { sigla, significado, onde, mod, aberto };
  });
  const abertos = lista.filter((t) => t.aberto).length;

  return (
    <section className="section" id="resumo">
      <Paisagem cena={21} foco="12% 60%">
        <div><h2>{RESUMO.titulo}</h2><p>Biblioteca de feitiçaria</p></div>
      </Paisagem>
      <p className="glossario-conta"><strong>{abertos} de {lista.length}</strong> termos desbloqueados. Cada um abre quando você estuda o assunto.</p>
      <div className="trilha-barra glossario-barra" aria-hidden="true"><i style={{ width: `${(abertos / lista.length) * 100}%` }} /></div>
      <div className="card">
        <div className="table-wrap">
          <table className="glossario">
            <thead><tr><th>Sigla/Termo</th><th>Significado</th></tr></thead>
            <tbody>
              {lista.map((t) => (
                <tr key={t.sigla} className={t.aberto ? 'aberto' : 'selado'}>
                  <td><i aria-hidden="true">{t.aberto ? '◆' : '◇'}</i> {t.sigla}</td>
                  <td>{t.aberto ? t.significado : (
                    <Link to={t.onde.includes('-') ? `/licao/${t.onde}` : `/modulo/${t.mod}`}>
                      Estude {modulo(t.mod!).curto}
                    </Link>
                  )}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
