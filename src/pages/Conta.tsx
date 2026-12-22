import { useEffect } from 'react';
import Backup from '../components/Backup';
import { Guardiao } from '../components/Arte';
import { apagarConta, entrar, ligar, sair, useConta } from '../lib/nuvem';

export default function Conta() {
  const conta = useConta();
  useEffect(() => {
    ligar();
    document.title = 'Conta | DOOM PROTOCOL';
    return () => { document.title = 'DOOM PROTOCOL | Instituto de Cibersegurança de Latvéria'; };
  }, []);

  return (
    <section className="section conta">
      <div className="conta-entrada">
        <Guardiao tipo="automato" />
        <div>
          {conta.estado === 'dentro' ? (
            <>
              <h1 className="titulo-simples">{conta.nome ? `Olá, ${conta.nome}` : 'Sua conta'}</h1>
              <p>{conta.email}</p>
              <p role="status">{conta.salvo ? `Progresso guardado na conta às ${conta.salvo.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}.` : 'Guardando seu progresso...'}</p>
              <button type="button" className="btn-quiet link-botao" onClick={() => void sair()}>Sair deste aparelho</button>
            </>
          ) : (
            <>
              <h1 className="titulo-simples">Continue em qualquer aparelho</h1>
              <p>Entre com sua conta Google e o que você faz no celular aparece no computador. O progresso daqui é somado ao da conta.</p>
              <button type="button" className="btn-primary" disabled={!conta.pronto || conta.estado === 'carregando'} onClick={() => void entrar()}>
                {conta.estado === 'carregando' ? 'Entrando...' : 'Entrar com o Google'}
              </button>
              <p className="conta-nota">A conta é opcional. Sem ela, tudo funciona, só que salvo neste aparelho.</p>
            </>
          )}
          <p role="alert" className="conta-aviso">{conta.aviso}</p>
        </div>
      </div>

      <div className="bloco">
        <h2>O que fica guardado</h2>
        <ul>
          <li><strong>Da sua conta Google:</strong> nome, e-mail e foto de perfil, que o Google envia no login. O site nunca vê sua senha.</li>
          <li><strong>Do seu estudo:</strong> lições, provas, respostas, sequência, revisão e desafios da máquina.</li>
          <li><strong>Para quê:</strong> só para reconhecer você e juntar o progresso. Sem anúncios e sem venda de dados.</li>
          <li><strong>Onde:</strong> no Firebase, serviço do Google. Só a sua conta e quem administra o projeto alcançam esses dados.</li>
          <li><strong>Até quando:</strong> até você apagar a conta aqui.</li>
        </ul>
        <p>Se você é criança, peça para um responsável entrar com você.</p>
        {conta.estado === 'dentro' && (
          <button type="button" className="conta-apagar" onClick={() => { if (window.confirm('Apagar a conta e a cópia na nuvem? O progresso deste aparelho continua aqui.')) void apagarConta(); }}>
            Apagar minha conta
          </button>
        )}
      </div>
      <Backup />
    </section>
  );
}
