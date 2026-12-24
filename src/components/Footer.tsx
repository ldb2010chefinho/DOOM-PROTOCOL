import { Bandeira } from './Arte';

export default function Footer({ curto }: { curto: boolean }) {
  return (
    <footer>
      {!curto && <Bandeira />}
      {!curto && <p>◈ DOOM PROTOCOL v2.0 | Instituto de Treinamento Latveriano</p>}
      {!curto && <p>Por ordem de Doom. Acesso autorizado. Todos os protocolos monitorados.</p>}
      <p className="fan-note">Projeto de fã e fins educacionais. Latvéria e Doctor Doom pertencem à Marvel; sem afiliação.</p>
    </footer>
  );
}
