import type { Pergunta } from './quiz';
import { LICOES_TRILHAS } from './licoesTrilhas';

// Lições curtas (5 a 10 min) dos módulos 01 a 04 e do 14 (SOC); o resto vem de licoesTrilhas.ts: uma ideia, um exemplo, 3 perguntas.
export interface Licao {
  id: string;        // "01-2" = segunda lição do módulo 01
  mod: string;
  titulo: string;
  min: number;
  html: string;
  maquina?: boolean; // tem algo para testar no terminal
  perguntas: Pergunta[];
}

// a alternativa certa vem primeiro; a tela embaralha
const p = (q: string, certa: string, erradas: string[], explain: string): Pergunta =>
  ({ q, options: [certa, ...erradas], correct: 0, explain });

export const LICOES: Licao[] = [
  { id: '01-1', mod: '01', titulo: 'Os três pilares', min: 5,
    html: `<p>Cibersegurança é proteger sistemas, redes e dados contra acesso não autorizado. Quase todo problema quebra um destes três pilares:</p>
<ul><li><strong>Confidencialidade:</strong> só quem pode, vê.</li><li><strong>Integridade:</strong> ninguém altera sem permissão.</li><li><strong>Disponibilidade:</strong> está no ar quando você precisa.</li></ul>
<p><strong>Exemplo:</strong> alguém lê suas notas sem permissão (confidencialidade), troca um 5 por um 10 (integridade) ou derruba o portal no dia da matrícula (disponibilidade).</p>`,
    perguntas: [
      p('O site de ingressos caiu na hora da venda. Qual pilar falhou?', 'Disponibilidade', ['Confidencialidade', 'Integridade', 'Nenhum, é só azar'], 'O serviço deveria estar acessível e não estava.'),
      p('Um estagiário abre a folha de pagamento sem ter permissão. O que foi quebrado?', 'Confidencialidade', ['Integridade', 'Disponibilidade', 'Backup'], 'Ele só olhou: a informação deixou de ser restrita.'),
      p('Que recurso ajuda a descobrir se um arquivo baixado foi alterado?', 'Comparar o hash SHA-256', ['Aumentar a memória', 'Trocar o nome do arquivo', 'Abrir em outro programa'], 'Se o conteúdo mudar, o hash muda. Isso é integridade.'),
    ] },
  { id: '01-2', mod: '01', titulo: 'LGPD: dados pessoais', min: 5,
    html: `<p>A <strong>LGPD</strong> é a lei brasileira que protege dados pessoais. A pessoa dona dos dados pode saber o que guardam sobre ela, pedir correção, retirar o consentimento e, em certos casos, pedir a exclusão.</p>
<p>Alguns são <strong>dados sensíveis</strong> e pedem mais cuidado: biometria, genética, saúde, vida sexual, origem racial ou étnica, religião, opinião política e filiação a sindicato.</p>
<p><strong>Exemplo:</strong> uma academia que pede sua digital na catraca está guardando um dado sensível.</p>`,
    perguntas: [
      p('Qual destes é um dado pessoal sensível?', 'A impressão digital', ['O nome da empresa', 'O modelo do notebook', 'A cor do tema do site'], 'Biometria está na lista de dados sensíveis.'),
      p('Um cliente pede para saber quais dados a loja tem sobre ele. A loja deve:', 'Informar, porque é direito dele', ['Recusar, os dados são da loja', 'Cobrar para mostrar', 'Apagar tudo sem avisar'], 'Saber quais dados são armazenados é um direito do titular.'),
      p('Consentimento dado uma vez pode ser retirado?', 'Sim, a pessoa pode revogar', ['Não, vale para sempre', 'Só depois de cinco anos', 'Só se a empresa fechar'], 'Revogar o consentimento é um dos direitos.'),
    ] },
  { id: '01-3', mod: '01', titulo: 'Quem é quem entre hackers', min: 5,
    html: `<p>"Hacker" não é sinônimo de criminoso. O que muda é a <strong>autorização</strong> e a intenção.</p>
<ul><li><strong>White hat:</strong> contratado para achar falhas e ajudar a corrigir.</li><li><strong>Black hat:</strong> invade para roubar, extorquir ou sabotar.</li><li><strong>Grey hat:</strong> age sem autorização, mas avisa depois.</li><li><strong>Script kiddie:</strong> usa ferramenta pronta sem entender.</li></ul>
<p><strong>Exemplo:</strong> testar a fechadura de uma casa porque o dono pediu é serviço. Testar sem ele pedir é invasão, mesmo que você avise depois.</p>`,
    perguntas: [
      p('Uma empresa contrata alguém para tentar invadir o próprio sistema. Essa pessoa é:', 'White hat', ['Black hat', 'Script kiddie', 'Grey hat'], 'Há contrato e autorização.'),
      p('Alguém invade sem permissão e depois manda um e-mail explicando a falha. É:', 'Grey hat', ['White hat', 'Black hat contratado', 'Analista de SOC'], 'Avisar depois não substitui a autorização.'),
      p('O que separa um teste legítimo de um crime?', 'A autorização do dono', ['A ferramenta usada', 'O horário do teste', 'O sistema operacional'], 'Sem autorização, é invasão.'),
    ] },
  { id: '01-4', mod: '01', titulo: 'Golpes e programas maliciosos', min: 6,
    html: `<p><strong>Malware</strong> é programa malicioso. Os mais comuns:</p>
<ul><li><strong>Vírus:</strong> se anexa a arquivos.</li><li><strong>Worm:</strong> se espalha sozinho pela rede.</li><li><strong>Trojan:</strong> finge ser um programa legítimo.</li><li><strong>Ransomware:</strong> sequestra seus arquivos e pede resgate.</li></ul>
<p><strong>Phishing</strong> é o golpe que imita alguém de confiança para roubar informação. <strong>Exemplo:</strong> um SMS "do banco" com link e pressa: "sua conta será bloqueada hoje".</p>`,
    perguntas: [
      p('Os arquivos ficaram criptografados e apareceu um pedido de pagamento. Isso é:', 'Ransomware', ['Adware', 'Spyware', 'Worm'], 'Sequestrar dados e pedir resgate é ransomware.'),
      p('Um "jogo grátis" instala um acesso escondido no PC. É um:', 'Trojan', ['Worm', 'Backup', 'Firewall'], 'Ele se disfarça de algo legítimo.'),
      p('Chega um e-mail urgente pedindo sua senha por um link. O melhor a fazer é:', 'Não clicar e conferir pelo canal oficial', ['Responder com a senha', 'Encaminhar para colegas clicarem', 'Clicar para ver se é real'], 'Urgência mais pedido de senha é sinal de phishing.'),
    ] },
  { id: '01-5', mod: '01', titulo: 'Como se proteger', min: 5,
    html: `<p>Poucos hábitos evitam boa parte dos problemas:</p>
<ul><li>Uma senha longa e <strong>diferente</strong> em cada conta.</li><li><strong>2FA</strong> (segundo fator) sempre que der.</li><li>Sistema e aplicativos atualizados.</li><li>Backup na regra <strong>3-2-1</strong>: 3 cópias, 2 tipos de mídia, 1 fora do local.</li></ul>
<p><strong>Exemplo:</strong> se uma loja vazar sua senha e você a repete no e-mail, o invasor entra nos dois.</p>`,
    perguntas: [
      p('Qual é o maior risco de usar a mesma senha em tudo?', 'Um vazamento abre todas as contas', ['O navegador fica lento', 'A senha expira sozinha', 'O 2FA para de funcionar'], 'A senha vazada em um lugar é testada nos outros.'),
      p('O que o 2FA acrescenta?', 'Uma segunda prova além da senha', ['Uma senha mais curta', 'Um antivírus', 'Uma VPN'], 'Mesmo com a senha, falta o segundo fator.'),
      p('Na regra 3-2-1, o "1" é:', 'Uma cópia fora do local', ['Um backup por ano', 'Um único disco', 'Uma pessoa responsável'], 'Se o local pegar fogo ou for invadido, sobra uma cópia.'),
    ] },

  { id: '02-1', mod: '02', titulo: 'As peças do computador', min: 6,
    html: `<ul><li><strong>CPU:</strong> executa as instruções.</li><li><strong>RAM:</strong> memória de trabalho; apaga ao desligar.</li><li><strong>HD, SSD, NVMe:</strong> guardam os arquivos mesmo desligado.</li><li><strong>Placa de rede:</strong> conecta à rede e tem um endereço <strong>MAC</strong>.</li><li><strong>BIOS/UEFI:</strong> liga o hardware antes do sistema.</li></ul>
<p><strong>Exemplo:</strong> a mesa é a RAM (o que você está usando agora) e o armário é o SSD (o que fica guardado).</p>`,
    perguntas: [
      p('Faltou luz e o texto não salvo sumiu. Onde ele estava?', 'Na RAM', ['No SSD', 'Na placa de rede', 'Na UEFI'], 'A RAM é volátil.'),
      p('Qual peça executa as instruções dos programas?', 'CPU', ['HD', 'MAC', 'RAM'], 'A CPU processa.'),
      p('O endereço MAC identifica:', 'A placa de rede', ['O usuário', 'O site visitado', 'O disco'], 'Cada interface de rede tem o seu.'),
    ] },
  { id: '02-2', mod: '02', titulo: 'Do clique ao hardware', min: 5,
    html: `<p>Um pedido seu passa por camadas:</p><p><code>Você → Programa → Sistema operacional → Driver → Hardware</code></p>
<p>O <strong>sistema operacional</strong> divide os recursos. O <strong>driver</strong> traduz o pedido para a peça.</p>
<p><strong>Exemplo:</strong> ao imprimir, o editor pede ao sistema, o driver da impressora traduz e o papel sai. Na segurança, cada camada é um lugar que precisa de atualização.</p>`,
    perguntas: [
      p('Quem traduz os comandos para uma peça específica?', 'O driver', ['O usuário', 'O monitor', 'O antivírus'], 'Cada peça tem seu driver.'),
      p('Quem gerencia os recursos entre os programas?', 'O sistema operacional', ['A placa de rede', 'O teclado', 'O navegador'], 'Ele decide quem usa CPU, memória e disco.'),
      p('Por que atualizar drivers e firmware também importa?', 'Eles podem ter falhas', ['Deixam a tela maior', 'Apagam vírus sozinhos', 'Não importa'], 'Toda camada é código, e código tem falha.'),
    ] },

  { id: '03-1', mod: '03', titulo: 'Windows pelo terminal', min: 6,
    html: `<p>No Prompt de Comando:</p><pre><code>dir            lista os arquivos
cd Desktop     entra numa pasta
ipconfig       mostra o IP da máquina
netstat -an    mostra as conexões de rede
net user       lista as contas
tasklist       lista os processos</code></pre>
<p><strong>Exemplo:</strong> suspeita de um programa estranho? <code>tasklist</code> mostra o que está rodando e <code>netstat -an</code> mostra com quem há conexão.</p>`,
    perguntas: [
      p('Você quer ver o IP de um Windows. O que digita?', 'ipconfig', ['dir', 'net user', 'tasklist'], 'ipconfig mostra IP, máscara e gateway.'),
      p('Qual comando mostra os processos em execução?', 'tasklist', ['ping', 'mkdir', 'cd'], 'Ele traz também o PID de cada um.'),
      p('Para conferir se apareceu uma conta desconhecida:', 'net user', ['netstat -an', 'dir', 'ipconfig'], 'Lista as contas locais.'),
    ] },
  { id: '03-2', mod: '03', titulo: 'Andando pelo Linux', min: 6, maquina: true,
    html: `<p>No Linux tudo começa na raiz <code>/</code>. Alguns endereços: <code>/etc</code> (configurações), <code>/home</code> (pastas das pessoas), <code>/var/log</code> (registros), <code>/tmp</code> (temporários).</p>
<pre><code>pwd        onde estou
ls -la     lista tudo, inclusive ocultos
cd /etc    vai para /etc
cd ..      sobe um nível</code></pre>
<p><strong>Teste agora:</strong> abra a máquina e rode os quatro, um de cada vez.</p>`,
    perguntas: [
      p('Qual comando diz em que pasta você está?', 'pwd', ['ls', 'cd', 'cat'], 'pwd = print working directory.'),
      p('Um arquivo começa com ponto e não aparece. Qual mostra?', 'ls -la', ['ls', 'pwd', 'cd .'], 'A opção -a inclui os ocultos.'),
      p('Onde costumam ficar os registros (logs)?', '/var/log', ['/tmp', '/home', '/bin'], 'É um dos primeiros lugares de uma investigação.'),
    ] },
  { id: '03-3', mod: '03', titulo: 'Arquivos e busca', min: 6, maquina: true,
    html: `<pre><code>mkdir treino          cria uma pasta
touch nota.txt        cria um arquivo vazio
cp nota.txt copia.txt copia
mv copia.txt velha.txt move ou renomeia
rm velha.txt          apaga (não há lixeira)
cat arquivo           mostra o conteúdo
grep erro arquivo     mostra só as linhas com "erro"</code></pre>
<p><strong>Teste agora:</strong> crie a pasta <code>treino</code> na máquina e um arquivo dentro dela.</p>`,
    perguntas: [
      p('Como renomear a.txt para b.txt?', 'mv a.txt b.txt', ['cp a.txt b.txt', 'rm a.txt b.txt', 'cat a.txt b.txt'], 'Renomear é mover para outro nome. cp deixaria os dois.'),
      p('Um log tem mil linhas e você quer só as que têm "falha". Use:', 'grep falha log.txt', ['cat falha', 'touch falha', 'ls falha'], 'grep filtra linhas.'),
      p('O que acontece com um arquivo apagado com rm?', 'Não vai para lixeira nenhuma', ['Vai para /tmp', 'Fica oculto', 'Volta ao reiniciar'], 'Confira o nome antes de apertar Enter.'),
    ] },
  { id: '03-4', mod: '03', titulo: 'Permissões', min: 7, maquina: true,
    html: `<p>Cada arquivo diz o que o <strong>dono</strong>, o <strong>grupo</strong> e os <strong>outros</strong> podem fazer: ler (r=4), escrever (w=2), executar (x=1). Some os valores de cada bloco.</p>
<p><strong>Exemplo:</strong> <code>chmod 640 nota.txt</code> dá ao dono 4+2 = ler e escrever, ao grupo 4 = só ler, aos outros nada.</p>
<p><strong>Teste agora:</strong> rode <code>ls -l</code>, mude com <code>chmod</code> e rode de novo.</p>`,
    perguntas: [
      p('Quanto vale "ler e executar" (r-x)?', '5', ['6', '3', '7'], '4 + 1 = 5.'),
      p('O que significa 700?', 'Só o dono pode tudo', ['Todos podem tudo', 'Todos só leem', 'Ninguém acessa'], '7 para o dono, 0 para grupo e outros.'),
      p('Por que 777 é arriscado?', 'Qualquer um pode alterar e executar', ['O arquivo some', 'Ele ocupa mais disco', 'O dono perde acesso'], 'Permissão demais é porta aberta.'),
    ] },
  { id: '03-5', mod: '03', titulo: 'Processos e rede', min: 6, maquina: true,
    html: `<pre><code>ps aux          processos rodando
kill PID        pede para um processo encerrar
kill -9 PID     força o encerramento
ip addr         interfaces e IPs
ping -c 4 host  testa se o host responde
ss -tulpn       portas em escuta</code></pre>
<p><strong>Exemplo:</strong> uma porta aberta que ninguém reconhece merece investigação: <code>ss -tulpn</code> mostra qual programa a abriu.</p>`,
    perguntas: [
      p('O que "kill -9" faz?', 'Força o processo a encerrar', ['Apaga 9 arquivos', 'Reinicia o computador', 'Espera 9 segundos'], '-9 é o sinal que não pode ser ignorado.'),
      p('Qual comando mostra o IP no Linux?', 'ip addr', ['ipconfig /all', 'pwd', 'ps aux'], 'ipconfig é do Windows.'),
      p('Para ver quais portas estão em escuta:', 'ss -tulpn', ['ls -la', 'cat /tmp', 'chmod 755'], 'O -l filtra as que estão escutando.'),
    ] },

  { id: '04-1', mod: '04', titulo: 'As camadas da rede', min: 7,
    html: `<p>A rede é explicada em camadas. O modelo <strong>TCP/IP</strong> usa quatro:</p>
<ul><li><strong>Aplicação:</strong> HTTP, DNS, SSH.</li><li><strong>Transporte:</strong> TCP e UDP.</li><li><strong>Internet:</strong> IP (endereços e rotas).</li><li><strong>Acesso à rede:</strong> cabo e Wi-Fi.</li></ul>
<p>O modelo OSI divide o mesmo em sete. <strong>Exemplo:</strong> é como uma carta: o texto, o registro de entrega, o endereço e o caminhão.</p>`,
    perguntas: [
      p('Em qual camada fica o IP?', 'Internet (rede)', ['Aplicação', 'Transporte', 'Acesso à rede'], 'É ela que endereça e roteia.'),
      p('HTTP e DNS são protocolos de qual camada?', 'Aplicação', ['Internet', 'Acesso à rede', 'Transporte'], 'São os que os programas usam.'),
      p('Quantas camadas tem o modelo OSI?', '7', ['4', '5', '3'], 'O TCP/IP é o de 4.'),
    ] },
  { id: '04-2', mod: '04', titulo: 'Endereço IP', min: 7,
    html: `<p>O <strong>IPv4</strong> tem 4 números de 0 a 255, como <code>192.168.1.10</code>. Faixas privadas, usadas dentro de casa e de empresas: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code> e <code>192.168.0.0/16</code>.</p>
<p>O <code>/24</code> diz que os três primeiros números identificam a rede. <strong>Exemplo:</strong> <code>192.168.1.0/24</code> tem 256 endereços, 254 para aparelhos.</p>
<p>O <strong>IPv6</strong> é o formato novo, com muito mais endereços.</p>`,
    perguntas: [
      p('Qual destes é um IP privado?', '10.1.2.3', ['8.8.8.8', '200.10.5.1', '142.250.80.46'], 'Começa em 10, faixa privada.'),
      p('Numa rede /24, o que os três primeiros números indicam?', 'A rede', ['O aparelho', 'A porta', 'O protocolo'], 'O último identifica o aparelho.'),
      p('Por que o IPv6 foi criado?', 'Para ter muito mais endereços', ['Para dispensar roteadores', 'Para acabar com senhas', 'Para substituir o Wi-Fi'], 'Os endereços IPv4 são poucos.'),
    ] },
  { id: '04-3', mod: '04', titulo: 'TCP, UDP e portas', min: 7,
    html: `<p><strong>TCP</strong> confirma a entrega e mantém a ordem. <strong>UDP</strong> envia sem confirmar, e é mais rápido.</p>
<p>A <strong>porta</strong> indica qual serviço recebe: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 3389 área de trabalho remota.</p>
<p><strong>Exemplo:</strong> o IP é o prédio e a porta é o apartamento.</p>`,
    perguntas: [
      p('Numa chamada ao vivo, velocidade importa mais que repetir pacote perdido. Usa-se mais:', 'UDP', ['TCP', 'FTP', 'SSH'], 'Atrasar seria pior que perder um pedacinho.'),
      p('Um servidor tem a porta 22 aberta. Que serviço se espera?', 'SSH', ['HTTPS', 'DNS', 'E-mail'], 'SSH usa a 22.'),
      p('Qual porta o HTTPS usa por padrão?', '443', ['80', '21', '3306'], '80 é HTTP, sem criptografia.'),
    ] },
  { id: '04-4', mod: '04', titulo: 'DNS, DHCP e VPN', min: 6,
    html: `<ul><li><strong>DNS:</strong> transforma nome em IP.</li><li><strong>DHCP:</strong> entrega IP, gateway e DNS a quem entra na rede.</li><li><strong>VPN:</strong> cria um túnel criptografado por dentro de uma rede pública.</li></ul>
<p><strong>Exemplo:</strong> ao entrar no Wi-Fi, o DHCP dá seu endereço. Ao digitar um site, o DNS descobre o IP dele.</p>`,
    perguntas: [
      p('O site não abre pelo nome, mas abre pelo IP. O suspeito é:', 'DNS', ['DHCP', 'VPN', 'O teclado'], 'A tradução do nome está falhando.'),
      p('Quem entrega o IP ao notebook que acabou de entrar na rede?', 'DHCP', ['DNS', 'SSH', 'HTTP'], 'É a configuração automática.'),
      p('Para que serve uma VPN?', 'Criar um túnel criptografado', ['Aumentar o sinal do Wi-Fi', 'Trocar de senha', 'Apagar o histórico'], 'Quem está no caminho não lê o conteúdo.'),
    ] },
  { id: '04-5', mod: '04', titulo: 'Olhando pacotes com o Wireshark', min: 7,
    html: `<p>O <strong>Wireshark</strong> mostra os pacotes que passam pela placa de rede. Filtros mais usados:</p>
<pre><code>ip.addr == 192.168.1.1   de ou para este IP
tcp.port == 80           porta 80
dns                      só DNS
icmp                     só ping</code></pre>
<p><strong>Exemplo:</strong> em HTTP, sem o S, um formulário de login aparece em texto legível. Capture só em redes suas ou com autorização.</p>`,
    perguntas: [
      p('Qual filtro mostra apenas consultas de nomes?', 'dns', ['icmp', 'tcp.port == 22', 'name'], 'O filtro leva o nome do protocolo.'),
      p('Por que uma senha enviada por HTTP é um problema?', 'Vai em texto legível pela rede', ['Fica longa demais', 'O servidor não recebe', 'Só funciona no Wi-Fi'], 'Sem TLS, quem captura lê.'),
      p('Capturar tráfego de uma rede alheia sem autorização é:', 'Proibido, não faça', ['Liberado se for para estudar', 'Liberado em Wi-Fi aberto', 'Obrigatório'], 'Pratique só no que é seu ou autorizado.'),
    ] },
  { id: '14-1', mod: '14', titulo: "O que um SOC olha", min: 6,
    html: "<p>O SOC vigia os sistemas. A matéria-prima são os <strong>logs</strong>: firewall, Windows, proxy, DNS. O <strong>SIEM</strong> junta tudo e dispara alertas.</p><p><strong>Exemplo:</strong> sozinho, um login às 3h diz pouco; junto com um download estranho, diz mais.</p>",
    perguntas: [
      p("Para que serve um SIEM?", "Juntar logs e gerar alertas", ["Editar fotos", "Substituir o backup", "Criar senhas"], "Ele correlaciona fontes."),
      p("Onde procurar um domínio suspeito acessado?", "Logs de DNS e proxy", ["Na BIOS", "No papel de parede", "No monitor"], "Eles registram o destino."),
      p("Um alerta é:", "Um evento que uma regra marcou", ["Sempre uma invasão", "Um vírus", "Um relatório anual"], "Precisa ser analisado."),
    ] },
  { id: '14-2', mod: '14', titulo: "Analisar um log", min: 6, maquina: true,
    html: "<p>Cinco perguntas: <strong>quem, de onde, quando, o quê e o que veio depois</strong>.</p><pre><code>10:01:02 Failed password for admin from 203.0.113.50\n10:01:09 Accepted password for admin from 203.0.113.50</code></pre><p><strong>Teste:</strong> na máquina, leia <code>/var/log/auth.log</code> com <code>grep</code>.</p>",
    perguntas: [
      p("No trecho, o que mudou na segunda linha?", "A senha foi aceita", ["O servidor desligou", "O IP mudou", "A conta foi criada"], "Falha seguida de sucesso."),
      p("Qual comando filtra só as falhas?", "grep Failed auth.log", ["rm auth.log", "cd Failed", "chmod auth.log"], "grep filtra linhas."),
      p("O que conferir depois de um sucesso suspeito?", "O que a conta fez em seguida", ["A cor do terminal", "O preço do servidor", "Nada"], "O depois mostra o alcance."),
    ] },
  { id: '14-3', mod: '14', titulo: "Verdadeiro ou falso positivo", min: 6,
    html: "<p><strong>Falso positivo:</strong> o alerta disparou, mas a atividade é legítima. Antes de decidir, confira usuário, origem, horário e mudanças programadas.</p><p><strong>Exemplo:</strong> um backup noturno transfere muitos dados todo dia, do mesmo servidor, no mesmo horário.</p>",
    perguntas: [
      p("Alerta de muitos dados às 2h, e é o backup agendado. É:", "Falso positivo", ["Verdadeiro positivo", "Ransomware", "Phishing"], "Atividade esperada e confirmada."),
      p("Antes de fechar um alerta você deve:", "Anotar o que conferiu", ["Apagar o log", "Desligar a regra", "Ignorar"], "Outra pessoa precisa entender."),
      p("O mesmo falso positivo toda noite pede:", "Ajustar a regra, com aprovação", ["Desligar o SIEM", "Parar o backup", "Bloquear o servidor"], "Ruído esconde o que importa."),
    ] },
  { id: '14-4', mod: '14', titulo: "Severidade e escalonamento", min: 6,
    html: "<p>A severidade considera <strong>o que foi atingido</strong> e <strong>quanto já aconteceu</strong>. Cada empresa tem sua tabela.</p><p><strong>Exemplo:</strong> varredura bloqueada é baixa; conta de administrador comprometida é crítica.</p>",
    perguntas: [
      p("Qual é mais grave?", "Administrador com acesso indevido", ["Varredura bloqueada", "Um e-mail de propaganda", "Uma senha errada isolada"], "Privilégio alto, dano alto."),
      p("Você não tem certeza e o risco é alto. O que fazer?", "Escalar com o que já sabe", ["Esperar ter certeza", "Fechar o alerta", "Testar no servidor"], "Demora custa caro."),
      p("Severidade depende de:", "Impacto e alcance", ["Tamanho do arquivo de log", "Humor do analista", "Cor do alerta no seu gosto"], "É sobre o que pode ser afetado."),
    ] },
  { id: '14-5', mod: '14', titulo: "Escrever o chamado", min: 6,
    html: "<p>Um bom chamado permite agir sem perguntar de novo: título, severidade, quando, o que você viu, o alcance, o que já fez e o que pede. Separe <strong>fato</strong> de <strong>suspeita</strong>.</p>",
    perguntas: [
      p("Qual é um fato?", "3 falhas e 1 sucesso do IP 203.0.113.50", ["O atacante é experiente", "Deve ser alguém de fora do país", "Acho que foi vírus"], "Está no log."),
      p("O que não pode faltar?", "Horário e sistema afetado", ["Sua opinião sobre a empresa", "A senha do usuário", "Um meme"], "Sem isso não dá para investigar."),
      p("Colar a senha do usuário no chamado é:", "Errado", ["Recomendado", "Obrigatório", "Indiferente"], "Chamado é lido por várias pessoas."),
    ] },
  { id: '14-6', mod: '14', titulo: "Caso de SIEM", min: 6,
    html: "<p>Em 4 minutos o SIEM mostra: falhas de login, um sucesso e a criação de um usuário novo. Separados parecem comuns; juntos indicam invasão com <strong>persistência</strong>.</p>",
    perguntas: [
      p("Criar um usuário novo depois de invadir serve para:", "Manter o acesso", ["Economizar disco", "Melhorar a rede", "Fazer backup"], "É persistência."),
      p("A severidade desse caso é:", "Alta ou crítica", ["Baixa", "Nenhuma", "Média, sempre"], "Há acesso e persistência."),
      p("O que preservar?", "Os logs", ["O papel de parede", "Os favoritos", "O cache do navegador do analista"], "São a evidência."),
    ] },
  ...LICOES_TRILHAS,
];

export const licoesDe = (mod: string) => LICOES.filter((l) => l.mod === mod);
