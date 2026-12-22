import { Guardiao } from './Arte';
import { Fragment, useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { buscar, normalizar, type ItemBusca } from '../lib/busca';
import { TOTAL_MODULOS } from '../data/modulos';

interface Props {
  aberta: boolean;
  onFechar: () => void;
}

// Destaca com <mark> o trecho que casou com a consulta (sem usar HTML cru)
function destacar(texto: string, consulta: string): ReactNode {
  const q = normalizar(consulta.trim());
  const i = q ? normalizar(texto).indexOf(q) : -1;
  if (i === -1) return texto;
  return (
    <>
      {texto.slice(0, i)}
      <mark>{texto.slice(i, i + q.length)}</mark>
      {texto.slice(i + q.length)}
    </>
  );
}

function trecho(texto: string, consulta: string, raio: number): ReactNode {
  const q = normalizar(consulta.trim());
  const i = normalizar(texto).indexOf(q);
  if (i === -1) return texto.slice(0, raio * 2);
  const ini = Math.max(0, i - raio);
  const fim = Math.min(texto.length, i + q.length + raio);
  return (
    <>
      {ini > 0 && '...'}
      {destacar(texto.slice(ini, fim), consulta)}
      {fim < texto.length && '...'}
    </>
  );
}

export default function Busca({ aberta, onFechar }: Props) {
  const [consulta, setConsulta] = useState('');
  const [selecionado, setSelecionado] = useState(-1);
  const entrada = useRef<HTMLInputElement>(null);
  const anteriorFocado = useRef<Element | null>(null);
  const navigate = useNavigate();

  const resultados = useMemo(() => (aberta ? buscar(consulta) : []), [aberta, consulta]);

  // Ao abrir: guarda quem tinha o foco, limpa e foca o campo. Ao fechar: devolve o foco.
  useEffect(() => {
    if (aberta) {
      anteriorFocado.current = document.activeElement;
      setConsulta('');
      setSelecionado(-1);
      entrada.current?.focus();
    } else if (anteriorFocado.current instanceof HTMLElement) {
      anteriorFocado.current.focus();
      anteriorFocado.current = null;
    }
  }, [aberta]);

  function irPara(item: ItemBusca) {
    onFechar();
    if (item.modulo === 'resumo') navigate('/', { state: { rolarPara: 'resumo', card: item.card } });
    else navigate(`/modulo/${item.modulo}`, { state: { card: item.card } });
  }

  function aoApertar(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Escape') {
      onFechar();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelecionado((i) => Math.min(i + 1, resultados.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelecionado((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && resultados.length > 0) {
      e.preventDefault();
      irPara(resultados[selecionado >= 0 ? selecionado : 0]);
    } else if (e.key === 'Tab') {
      // prende o foco dentro do modal
      const focaveis = Array.from(
        e.currentTarget.querySelectorAll<HTMLElement>('button, input'),
      ).filter((el) => el.offsetParent !== null);
      if (focaveis.length === 0) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
    }
  }

  // mantém o item selecionado visível
  useEffect(() => {
    document.querySelector('.search-result.selected')?.scrollIntoView({ block: 'nearest' });
  }, [selecionado]);

  return (
    <div
      className={'search-overlay' + (aberta ? ' open' : '')}
      onClick={(e) => { if (e.target === e.currentTarget) onFechar(); }}
      onKeyDown={aoApertar}
    >
      <div className="search-modal" role="dialog" aria-modal="true" aria-label="Buscar no site">
        <div className="search-input-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={entrada}
            type="text"
            value={consulta}
            onChange={(e) => { setConsulta(e.target.value); setSelecionado(-1); }}
            placeholder={`Buscar nos ${TOTAL_MODULOS} módulos`}
            autoComplete="off"
          />
          <kbd>ESC</kbd>
        </div>

        <div className="search-results">
          {!consulta.trim() && (
            <div className="search-empty">
              Digite para buscar em todos os {TOTAL_MODULOS} módulos — títulos, comandos e conceitos.
            </div>
          )}
          {consulta.trim() && resultados.length === 0 && (
            <div className="search-empty">
              <Guardiao tipo="bruxa-magia" altura={97} />
              Nenhum resultado para "{consulta}".
            </div>
          )}
          {resultados.map((item, i) => (
            <Fragment key={`${item.modulo}-${item.card}`}>
              <button
                type="button"
                className={'search-result' + (i === selecionado ? ' selected' : '')}
                onClick={() => irPara(item)}
              >
                <div className="search-result-meta">{item.tituloModulo}</div>
                <div className="search-result-title">{destacar(item.titulo, consulta)}</div>
                <div className="search-result-snippet">{trecho(item.texto, consulta, 60)}</div>
              </button>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
