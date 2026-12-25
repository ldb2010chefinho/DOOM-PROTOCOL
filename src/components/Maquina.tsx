import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Terminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import '@xterm/xterm/css/xterm.css';
import type { V86 } from 'v86';
import { VALOR } from '../lib/premios';
import { DESAFIOS, type Desafio } from '../data/desafios';
import { pintura } from './Mapa';
import { Guardiao } from './Arte';

const LABORATORIO = 22; // a pintura do laboratório do castelo

const CHAVE = 'doomProtocol.maquina.v1';
// teclas que o teclado do celular não tem
const TECLAS = [['Tab', '\t'], ['Ctrl+C', '\x03'], ['←', '\x1b[D'], ['↑', '\x1b[A'], ['↓', '\x1b[B'], ['→', '\x1b[C'], ['|', '|'], ['/', '/']];
export const abrirMaquina = () => window.dispatchEvent(new Event('abrir-maquina'));

function lerResolvidos(): string[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(CHAVE) ?? '[]');
    return Array.isArray(v) ? (v as string[]) : [];
  } catch {
    return [];
  }
}

async function sha256(texto: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function Cartao({ d, feito, aoAcertar }: { d: Desafio; feito: boolean; aoAcertar: () => void }) {
  const [valor, setValor] = useState('');
  const [errou, setErrou] = useState(false);

  async function conferir(e: FormEvent) {
    e.preventDefault();
    const certo = (await sha256(valor.trim().toLowerCase().replace(/^.*\//, ''))) === d.resposta;
    setErrou(!certo);
    if (certo) aoAcertar();
  }

  return (
    <li className={'desafio' + (feito ? ' feito' : '')}>
      <strong>{feito ? '◆' : '◇'} {d.titulo}</strong>
      <p>{d.pedido}</p>
      {feito ? (
        <p className="desafio-ok">Resolvido: +{VALOR.desafio} francos</p>
      ) : (
        <>
          <form onSubmit={conferir}>
            <input value={valor} onChange={(e) => setValor(e.target.value)} aria-label={'Resposta: ' + d.titulo} placeholder="Sua resposta" autoCapitalize="off" spellCheck={false} />
            <button type="submit">Conferir</button>
          </form>
          <p role="status" className="desafio-erro">{errou ? 'Ainda não. Confira no terminal e tente de novo.' : ''}</p>
          <details><summary>Dica</summary><p>{d.dica}</p></details>
        </>
      )}
    </li>
  );
}

// A máquina roda no próprio navegador (v86). Só é baixada quando a pessoa abre pela primeira vez.
export default function Maquina() {
  const [aberta, setAberta] = useState(false);
  const [jaAbriu, setJaAbriu] = useState(false);
  const [estado, setEstado] = useState<'ligando' | 'ligada' | 'erro'>('ligando');
  const [resolvidos, setResolvidos] = useState(lerResolvidos);
  const [rodada, setRodada] = useState(0); // muda para reiniciar a máquina
  const tela = useRef<HTMLDivElement>(null);
  const term = useRef<Terminal | null>(null);
  const vmRef = useRef<V86 | undefined>(undefined);
  const janela = useRef<HTMLDivElement>(null);
  const [aba, setAba] = useState<'terminal' | 'desafios'>('terminal'); // só vale em tela estreita

  useEffect(() => {
    const abrir = () => { setAberta(true); setJaAbriu(true); };
    window.addEventListener('abrir-maquina', abrir);
    return () => window.removeEventListener('abrir-maquina', abrir);
  }, []);

  useEffect(() => {
    if (!jaAbriu || !tela.current) return;
    let cancelado = false;
    let emulador: V86 | undefined;
    setEstado('ligando');

    const t = new Terminal({ fontFamily: "'JetBrains Mono', monospace", fontSize: window.innerWidth < 640 ? 11 : 14, cursorBlink: true, theme: { background: '#030605', foreground: '#d8f5dc', cursor: '#d0c416' } });
    const ajuste = new FitAddon();
    t.loadAddon(ajuste);
    t.open(tela.current);
    ajuste.fit(); // o Linux recebe este tamanho ao ligar, para as linhas não saírem da tela
    t.writeln('Ligando a máquina...');
    term.current = t;

    const vm = import.meta.env.BASE_URL + 'vm/';
    import('v86').then(({ V86 }) => {
      if (cancelado) return;
      emulador = new V86({
        wasm_path: vm + 'v86.wasm',
        memory_size: 128 * 1024 * 1024,
        bios: { url: vm + 'seabios.bin' },
        bzimage: { url: vm + 'bzImage' },
        initrd: { url: vm + 'initrd.xz' },
        cmdline: 'console=ttyS0 quiet loglevel=3 tsc=reliable random.trust_cpu=on doom_cols=' + t.cols + ' doom_rows=' + t.rows,
        autostart: true,
        disable_keyboard: true,
        disable_mouse: true,
      });
      vmRef.current = emulador;
      let limpou = false;
      emulador.add_listener('serial0-output-byte', (byte: number) => {
        if (!limpou) { limpou = true; t.reset(); setEstado('ligada'); }
        t.write(Uint8Array.of(byte));
      });
      emulador.add_listener('download-error', () => setEstado('erro'));
      t.onData((dados) => emulador?.serial0_send(dados));
    }).catch(() => setEstado('erro'));

    return () => {
      cancelado = true;
      vmRef.current = undefined;
      void emulador?.destroy();
      t.dispose();
      term.current = null;
    };
  }, [jaAbriu, rodada]);

  useEffect(() => {
    if (!aberta) return;
    term.current?.focus();
    // o Tab fica dentro da janela (dentro do terminal ele vai para o Linux)
    const prender = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || tela.current?.contains(document.activeElement)) return;
      const itens = [...janela.current!.querySelectorAll<HTMLElement>('button, input, summary')].filter((x) => x.getClientRects().length);
      const i = itens.indexOf(document.activeElement as HTMLElement);
      const fora = i === -1 || (e.shiftKey ? i === 0 : i === itens.length - 1);
      if (!fora) return;
      e.preventDefault();
      itens[e.shiftKey ? itens.length - 1 : 0]?.focus();
    };
    document.addEventListener('keydown', prender);
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && !tela.current?.contains(document.activeElement)) setAberta(false); };
    document.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', prender); document.removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, [aberta, estado]);

  const acertar = useCallback((id: string) => {
    setResolvidos((r) => {
      const novo = r.includes(id) ? r : [...r, id];
      try { localStorage.setItem(CHAVE, JSON.stringify(novo)); } catch { /* só em memória */ }
      return novo;
    });
  }, []);

  if (!jaAbriu) return null;

  return (
    <div ref={janela} className={'maquina aba-' + aba + (aberta ? ' aberta' : '')} role="dialog" aria-modal="true" aria-label="Máquina virtual">
      <div className="maquina-barra" style={{ backgroundImage: `linear-gradient(90deg, rgba(7, 16, 12, 0.92) 35%, rgba(7, 16, 12, 0.55)), url(${pintura(LABORATORIO)})` }}>
        <span className={'maquina-luz ' + estado} aria-hidden="true" />
        <strong>Laboratório<span className="so-largo"> do castelo</span></strong>
        <span className="maquina-estado" role="status">
          {estado === 'ligando' ? 'ligando' : estado === 'ligada' ? 'ligada' : 'não carregou. Verifique a internet e reinicie'}
        </span>
        <button type="button" onClick={() => setRodada((n) => n + 1)}>Reiniciar</button>
        <button type="button" onClick={() => setAberta(false)}>Fechar</button>
      </div>
      <div className="maquina-abas" role="group" aria-label="O que mostrar">
        {(['terminal', 'desafios'] as const).map((a) => (
          <button key={a} type="button" aria-pressed={aba === a} onClick={() => setAba(a)}>{a === 'terminal' ? 'Terminal' : 'Desafios'}</button>
        ))}
      </div>
      <div className="maquina-corpo">
        <div className="maquina-tela" ref={tela} key={rodada} />
        <ul className="desafios">
          <li className="desafios-topo">
            <img src={pintura(LABORATORIO)} alt="" />
            <div>
              <Guardiao tipo="automato" />
              <p><strong>{resolvidos.length === DESAFIOS.length ? 'Todos resolvidos. Latvéria agradece.' : 'Aqui você pode errar. Treine.'}</strong>
              A máquina é só sua e roda no navegador.</p>
            </div>
            <span>Desafios: {resolvidos.length}/{DESAFIOS.length}</span>
            <span className="trilha-barra" aria-hidden="true"><i style={{ width: `${(resolvidos.length / DESAFIOS.length) * 100}%` }} /></span>
          </li>
          {DESAFIOS.map((d) => <Cartao key={d.id} d={d} feito={resolvidos.includes(d.id)} aoAcertar={() => acertar(d.id)} />)}
        </ul>
      </div>
      <div className="maquina-teclas" role="group" aria-label="Teclas extras">
        {TECLAS.map(([nome, envia]) => (
          <button key={nome} type="button" onPointerDown={(e) => e.preventDefault()} onClick={() => vmRef.current?.serial0_send(envia)}>{nome}</button>
        ))}
      </div>
    </div>
  );
}
