// Perguntas dos quizzes: chave = número do módulo.
// Para adicionar perguntas, inclua novos objetos no array do módulo.

export interface Pergunta {
  q: string;          // enunciado
  options: string[];  // alternativas
  correct: number;    // índice da alternativa correta
  explain: string;    // explicação mostrada após corrigir
}

export const quizData: Record<string, Pergunta[]> = {
  "01": [
    { q: "Quais são os 3 pilares da tríade CIA?", options: ["Confidencialidade, Integridade e Disponibilidade", "Confidencialidade, Identidade e Disponibilidade", "Criptografia, Integridade e Auditoria", "Confiança, Integridade e Disponibilidade"], correct: 0, explain: "CIA = Confidencialidade, Integridade e Disponibilidade — os três pilares da segurança da informação." },
    { q: "Qual tipo de hacker atua sem autorização, mas reporta as falhas encontradas depois?", options: ["White Hat", "Black Hat", "Grey Hat", "Script Kiddie"], correct: 2, explain: "Grey Hat age numa zona cinzenta: sem autorização formal, mas com intenção de reportar, não explorar maliciosamente." },
    { q: "Um ataque derruba a loja virtual e os clientes não conseguem acessar. Qual pilar da CIA foi afetado?", options: ["Disponibilidade", "Confidencialidade", "Integridade", "Autenticidade"], correct: 0, explain: "Disponibilidade é o sistema estar acessível quando alguém precisa." },
    { q: "Alguém altera o valor de um boleto antes de ele chegar ao cliente. Qual pilar foi violado?", options: ["Integridade", "Disponibilidade", "Confidencialidade", "Nenhum, pois o boleto chegou"], correct: 0, explain: "Integridade garante que a informação não foi alterada sem autorização." },
    { q: "Uma empresa quer proteger contratos em papel guardados num armário. Que área cuida disso?", options: ["Segurança da Informação", "Apenas Segurança Digital", "Apenas o suporte de TI", "Nenhuma, papel não entra"], correct: 0, explain: "Segurança da Informação protege qualquer formato; a digital foca em dispositivos e internet." }
  ],
  "01L": [
    { q: "Para que serve uma máquina virtual num laboratório?", options: ["Isolar os testes num computador dentro do seu", "Deixar a internet mais rápida", "Substituir o antivírus do seu computador", "Guardar senhas"], correct: 0, explain: "O que acontece dentro da VM fica separado do seu sistema." },
    { q: "Qual modo de rede deixa as VMs conversarem sem acesso à internet?", options: ["Somente de hospedeiro (Host-only)", "Bridge", "NAT", "Wi-Fi público"], correct: 0, explain: "Host-only liga as VMs entre si e ao seu computador, sem saída para a internet." },
    { q: "Por que não usar o Metasploitable em modo Bridge?", options: ["Ele ficaria exposto na sua rede, cheio de falhas", "Ele ficaria mais lento", "O Bridge apaga o disco", "O Bridge exige pagamento"], correct: 0, explain: "Em Bridge, a máquina aparece como mais um aparelho na rede real." },
    { q: "Você quebrou a configuração do alvo. O que resolve mais rápido?", options: ["Restaurar um snapshot", "Reinstalar o sistema do seu computador", "Comprar mais memória", "Trocar o cabo de rede"], correct: 0, explain: "O snapshot devolve a VM ao estado salvo." },
    { q: "No Metasploitable, o ping para 8.8.8.8 respondeu. O que isso indica?", options: ["A rede não está isolada", "O laboratório está correto", "O snapshot falhou", "O nmap está desatualizado"], correct: 0, explain: "Um alvo vulnerável não deve alcançar a internet." }
  ],
  "02": [
    { q: "Qual componente armazena dados apenas temporariamente, perdendo tudo ao desligar?", options: ["SSD", "RAM", "HD", "BIOS"], correct: 1, explain: "RAM é memória volátil — perde os dados assim que a energia é cortada." },
    { q: "Qual firmware moderno substitui a BIOS tradicional e oferece Secure Boot?", options: ["UEFI", "POST", "NIC", "PCIe"], correct: 0, explain: "UEFI é a evolução da BIOS, com suporte a discos maiores e Secure Boot." },
    { q: "Um programa travou e o PC foi desligado sem salvar. Onde estavam os dados que se perderam?", options: ["Na RAM", "No SSD", "No NVMe", "Na UEFI"], correct: 0, explain: "A RAM é volátil: sem energia, o conteúdo se perde." },
    { q: "Qual recurso da UEFI ajuda a impedir que um sistema adulterado seja carregado na inicialização?", options: ["Secure Boot", "Overclock", "Modo avião", "Desfragmentação"], correct: 0, explain: "O Secure Boot só inicia componentes com assinatura confiável." },
    { q: "Que endereço identifica a placa de rede na rede local?", options: ["Endereço MAC", "Endereço de e-mail", "URL", "Porta TCP"], correct: 0, explain: "Cada placa de rede tem um endereço MAC." }
  ],
  "03": [
    { q: "No Linux, qual comando lista arquivos incluindo os ocultos?", options: ["dir", "ls -la", "cat", "pwd"], correct: 1, explain: "A flag -a do ls mostra também arquivos ocultos (que começam com ponto)." },
    { q: "O valor de permissão 755 em chmod significa:", options: ["rwxr-xr-x", "rwxrwxrwx", "rw-r--r--", "rwx------"], correct: 0, explain: "7=rwx (dono), 5=r-x (grupo), 5=r-x (outros) → rwxr-xr-x." },
    { q: "Você suspeita de um programa se comunicando com a internet num Windows. Qual comando lista as conexões ativas?", options: ["netstat -an", "mkdir", "cd", "tree"], correct: 0, explain: "netstat -an mostra conexões e portas com endereços numéricos." },
    { q: "Qual comando do Windows mostra o IP, a máscara e o gateway?", options: ["ipconfig", "tasklist", "net user", "dir"], correct: 0, explain: "ipconfig lista os adaptadores de rede e seus endereços." },
    { q: "Numa auditoria, você precisa ver as contas cadastradas no Windows. O que usar?", options: ["net user", "ping", "taskkill /F", "cls"], correct: 0, explain: "net user lista as contas de usuário do sistema." }
  ],
  "04": [
    { q: "Qual protocolo de transporte garante entrega confiável com handshake de 3 vias?", options: ["UDP", "ICMP", "TCP", "ARP"], correct: 2, explain: "TCP usa o 3-way handshake (SYN, SYN-ACK, ACK) para garantir entrega confiável." },
    { q: "Qual porta padrão é usada pelo HTTPS?", options: ["80", "443", "21", "22"], correct: 1, explain: "HTTPS usa a porta 443 por padrão; a 80 é do HTTP sem criptografia." },
    { q: "Um roteador decide o caminho dos pacotes. Em qual camada do modelo OSI ele atua principalmente?", options: ["Camada 3 (Rede)", "Camada 1 (Física)", "Camada 2 (Enlace)", "Camada 7 (Aplicação)"], correct: 0, explain: "Roteamento por endereço IP é função da camada de rede." },
    { q: "Qual destes é um endereço IPv4 privado?", options: ["192.168.10.5", "8.8.8.8", "1.1.1.1", "200.10.20.30"], correct: 0, explain: "10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16 são faixas privadas." },
    { q: "Quantos endereços utilizáveis por hosts existem numa rede /24?", options: ["254", "256", "255", "24"], correct: 0, explain: "São 256 endereços, menos o de rede e o de broadcast." }
  ],
  "05": [
    { q: "Qual linguagem é mais associada a desenvolvimento de exploits e engenharia reversa de baixo nível?", options: ["Python", "SQL", "C/C++", "HTML"], correct: 2, explain: "C/C++ trabalha próximo do hardware e memória, essencial para exploits e engenharia reversa." },
    { q: "Qual linguagem é citada como usada em Red Team e post-exploitation no Windows?", options: ["Python", "PowerShell", "SQL", "Go"], correct: 1, explain: "PowerShell é nativo do Windows e amplamente usado em operações de Red Team na plataforma." },
    { q: "Você precisa automatizar a análise de centenas de arquivos de log. Qual escolha é mais comum?", options: ["Python", "HTML", "CSS", "Somente SQL"], correct: 0, explain: "Python é muito usado para automação e análise de dados." },
    { q: "Para entender um ataque de XSS, qual linguagem é essencial?", options: ["JavaScript", "C", "SQL", "Go"], correct: 0, explain: "O XSS executa scripts no navegador, em JavaScript." },
    { q: "Por que um profissional de defesa deve saber programar?", options: ["Para automatizar tarefas e entender como ataques funcionam", "Para não precisar estudar redes", "Porque antivírus não existem", "Apenas para criar sites"], correct: 0, explain: "Programar ajuda a automatizar, analisar malware e criar defesas." }
  ],
  "06": [
    { q: "Você vai cifrar um arquivo em Python com a classe Fernet. De qual pacote ela vem?", options: ["hashlib", "cryptography", "secrets", "socket"], correct: 1, explain: "A classe Fernet, usada para AES simétrico, vem do pacote 'cryptography'." },
    { q: "Em Python, o que significa `s.connect_ex((ip, porta))` retornar 0?", options: ["Que a porta está fechada", "Que houve erro de DNS", "Que a conexão foi bem-sucedida (porta aberta)", "Que o host está offline"], correct: 2, explain: "connect_ex retorna 0 quando a conexão é estabelecida com sucesso — ou seja, a porta está aberta." },
    { q: "Um scanner feito em Python testa uma porta por vez e está lento. O que costuma acelerar?", options: ["Usar threads", "Trocar os nomes das variáveis", "Adicionar comentários", "Usar print com mais frequência"], correct: 0, explain: "Threads permitem esperar várias conexões ao mesmo tempo." },
    { q: "Qual biblioteca é usada para fazer requisições HTTP de forma simples?", options: ["requests", "csv", "struct", "textwrap"], correct: 0, explain: "requests facilita chamadas GET e POST." },
    { q: "O que o MD5 de uma senha NÃO oferece?", options: ["Proteção adequada para armazenar senhas", "Um resultado de tamanho fixo", "O mesmo resultado para a mesma entrada", "Um texto em hexadecimal"], correct: 0, explain: "Senhas devem usar funções lentas com sal, como PBKDF2 ou Argon2." }
  ],
  "06H": [
    { q: "Qual código indica que o servidor não sabe quem você é e exige autenticação?", options: ["401", "403", "404", "200"], correct: 0, explain: "401 pede autenticação; 403 é quando a identidade é conhecida mas não há permissão." },
    { q: "Como um site costuma lembrar que você fez login?", options: ["Com um identificador de sessão guardado num cookie", "O HTTP lembra sozinho de cada visitante", "Pelo nome do seu computador", "Guardando sua senha na URL"], correct: 0, explain: "O HTTP não guarda estado; o cookie de sessão é reenviado a cada pedido." },
    { q: "O que a marca HttpOnly de um cookie faz?", options: ["Impede que o JavaScript da página leia o cookie", "Obriga o site a usar HTTP sem cifra", "Apaga o cookie ao fechar a aba", "Cifra o banco de dados"], correct: 0, explain: "Isso reduz o estrago de um XSS sobre o cookie de sessão." },
    { q: "Um log mostra centenas de 404 em sequência vindos do mesmo IP. Qual suspeita?", options: ["Alguém procurando páginas ou pastas escondidas", "O site está mais rápido", "Um backup terminou", "O certificado foi renovado"], correct: 0, explain: "Ferramentas de enumeração testam muitos caminhos que não existem." },
    { q: "Qual parte da URL não é enviada ao servidor?", options: ["O fragmento, depois do #", "O caminho", "A consulta, depois do ?", "O host"], correct: 0, explain: "O fragmento é usado só pelo navegador." }
  ],
  "07": [
    { q: "Qual vulnerabilidade permite injetar scripts maliciosos que rodam no navegador da vítima?", options: ["SQL Injection", "XSS", "CSRF", "SSRF"], correct: 1, explain: "XSS (Cross-Site Scripting) injeta e executa script no contexto do navegador da vítima." },
    { q: "Qual é a defesa primária contra SQL Injection?", options: ["Escapar HTML", "Prepared Statements", "Usar cookies HttpOnly", "Aumentar o timeout"], correct: 1, explain: "Prepared Statements separam código SQL de dados, prevenindo a injeção na origem." },
    { q: "Um usuário troca o número na URL /pedidos/15 para /pedidos/16 e vê o pedido de outra pessoa. Que falha é essa?", options: ["Broken Access Control", "SQL Injection", "XSS", "Falha de criptografia"], correct: 0, explain: "O servidor precisa conferir se o recurso pertence a quem pediu." },
    { q: "Onde é mais seguro guardar o token de sessão no navegador?", options: ["Cookie HttpOnly, Secure e SameSite", "localStorage", "Na URL", "Num campo escondido visível ao JavaScript"], correct: 0, explain: "HttpOnly impede que scripts leiam o cookie." },
    { q: "Um servidor compara o token CSRF enviado com o da sessão, mas ambos estão vazios. O que deve fazer?", options: ["Recusar a requisição", "Aceitar, pois são iguais", "Criar o token e aceitar", "Ignorar o CSRF naquela rota"], correct: 0, explain: "Token ausente nunca pode passar na verificação." }
  ],
  "08": [
    { q: "Qual flag do Nmap faz o scan SYN, sem completar o handshake?", options: ["-sU", "-A", "-sS", "-F"], correct: 2, explain: "-sS é o SYN stealth scan: nunca completa o handshake TCP." },
    { q: "No Metasploit, qual comando define o alvo remoto do exploit?", options: ["set LHOST", "set RHOSTS", "use exploit", "show payloads"], correct: 1, explain: "RHOSTS define o(s) Remote Host(s), ou seja, o alvo do ataque." },
    { q: "Antes de rodar qualquer scan contra a rede de uma empresa, o que é obrigatório?", options: ["Autorização formal por escrito, com escopo", "Usar uma VPN", "Avisar um colega", "Rodar fora do horário comercial"], correct: 0, explain: "Sem autorização, o teste é crime." },
    { q: "Você quer verificar todas as 65535 portas TCP com o Nmap. Qual flag?", options: ["-p-", "-F", "-sn", "-h"], correct: 0, explain: "-F testa só as 100 portas mais comuns." },
    { q: "Qual ferramenta funciona como proxy para inspecionar requisições web?", options: ["Burp Suite", "Hashcat", "Aircrack-ng", "John the Ripper"], correct: 0, explain: "O Burp intercepta e permite analisar o tráfego HTTP." }
  ],
  "09": [
    { q: "O que o bit SUID permite quando aplicado a um binário?", options: ["Executar como o dono do arquivo", "Apenas leitura para todos", "Bloquear a exclusão do arquivo", "Executar sempre como root"], correct: 0, explain: "SUID faz o binário rodar com as permissões do seu dono, não de quem o executa." },
    { q: "Qual comando mostra pacotes de rede sendo capturados em tempo real?", options: ["top", "tcpdump", "df -h", "crontab -e"], correct: 1, explain: "tcpdump captura e exibe o tráfego de rede em tempo real diretamente no terminal." },
    { q: "Você quer ver tentativas de login com erro num log do Linux. Qual comando filtra as linhas?", options: ["grep", "cd", "mkdir", "whoami"], correct: 0, explain: "grep procura padrões dentro de arquivos." },
    { q: "Um arquivo com permissão 777 é um problema porque:", options: ["Qualquer usuário pode ler, alterar e executar", "Só o root pode abri-lo", "Ele fica oculto", "Não pode ser apagado"], correct: 0, explain: "Dê apenas o acesso necessário (menor privilégio)." },
    { q: "Para que serve guardar hashes dos arquivos importantes do sistema?", options: ["Detectar alterações comparando depois", "Economizar espaço", "Acelerar o boot", "Esconder os arquivos"], correct: 0, explain: "Se o hash mudou, o conteúdo mudou." }
  ],
  "10": [
    { q: "Você está criando um cofre de senhas. O que usar para transformar a senha mestra em chave?", options: ["MD5 simples", "PBKDF2", "Base64", "ROT13"], correct: 1, explain: "PBKDF2HMAC deriva uma chave criptográfica forte a partir da senha mestre e de um salt." },
    { q: "No Scanner de Portas com threads, o que evita condição de corrida na lista de resultados?", options: ["Um dicionário comum", "threading.Lock", "Uma fila FIFO manual", "Nada, threads não competem"], correct: 1, explain: "O threading.Lock garante que apenas uma thread por vez escreva na lista compartilhada." },
    { q: "No cofre de senhas, por que cifrar o arquivo inteiro?", options: ["Senha errada não abre e nada fica legível", "Para o arquivo ficar menor", "Para não precisar de senha mestre", "Para abrir mais rápido"], correct: 0, explain: "Nomes de serviços e usuários também são dados sensíveis." },
    { q: "Onde você deve testar o script de firewall pela primeira vez?", options: ["Numa máquina virtual de laboratório", "No servidor da empresa", "No roteador de casa", "Num computador de um amigo"], correct: 0, explain: "Um erro de regra pode cortar o seu próprio acesso." },
    { q: "Para que serve o salt ao derivar uma chave ou guardar uma senha?", options: ["Fazer senhas iguais gerarem resultados diferentes", "Substituir a senha", "Ser mantido em segredo no lugar da senha", "Comprimir os dados"], correct: 0, explain: "O salt inviabiliza tabelas pré-calculadas." }
  ],
  "11": [
    { q: "Qual comando SQL remove permissões antes concedidas a um usuário?", options: ["GRANT", "REVOKE", "DROP", "DELETE"], correct: 1, explain: "REVOKE retira permissões previamente concedidas com GRANT." },
    { q: "Qual técnica de SQL Injection usa atrasos (ex: SLEEP) para confirmar a falha sem retorno visível?", options: ["Union-based", "Error-based", "Time-based", "Blind Boolean"], correct: 2, explain: "Time-based injection mede o atraso de resposta para inferir se a injeção funcionou." },
    { q: "Qual comando retorna apenas os usuários com perfil de admin?", options: ["SELECT * FROM usuarios WHERE perfil = 'admin'", "DELETE FROM usuarios WHERE perfil = 'admin'", "UPDATE usuarios SET perfil = 'admin'", "DROP TABLE usuarios"], correct: 0, explain: "SELECT consulta; WHERE filtra as linhas." },
    { q: "O que acontece num UPDATE sem a cláusula WHERE?", options: ["Todas as linhas da tabela são alteradas", "Nada acontece", "Só a primeira linha muda", "O banco pede confirmação sempre"], correct: 0, explain: "Confira o WHERE antes de UPDATE e DELETE." },
    { q: "A conta usada pela aplicação no banco deve ter:", options: ["Somente as permissões necessárias", "Permissão total de administrador", "A senha padrão", "Acesso a todos os bancos"], correct: 0, explain: "Menor privilégio limita o estrago de uma invasão." }
  ],
  "12": [
    { q: "Qual algoritmo de hash é considerado quebrado e não deve mais ser usado para segurança?", options: ["SHA-256", "SHA-3", "MD5", "bcrypt"], correct: 2, explain: "MD5 tem colisões conhecidas e é considerado inseguro para fins criptográficos." },
    { q: "Criptografia assimétrica se caracteriza por usar:", options: ["A mesma chave para cifrar e decifrar", "Duas chaves — pública e privada", "Apenas hashes irreversíveis", "Nenhuma chave"], correct: 1, explain: "Assimétrica usa um par de chaves matematicamente relacionadas: uma pública, uma privada." },
    { q: "Você baixou um instalador e quer conferir se chegou sem alterações. O que comparar?", options: ["O hash SHA-256 publicado", "O tamanho do ícone", "O nome do arquivo", "A data de download"], correct: 0, explain: "Um hash diferente indica arquivo alterado ou corrompido." },
    { q: "No TLS, qual chave do servidor deve permanecer secreta?", options: ["A chave privada", "A chave pública", "O certificado", "O nome do domínio"], correct: 0, explain: "O certificado e a chave pública podem ser distribuídos." },
    { q: "Qual é a principal diferença entre hash e criptografia?", options: ["O hash não é feito para ser revertido", "O hash precisa de duas chaves", "A criptografia não usa chave", "São a mesma coisa"], correct: 0, explain: "Dados cifrados podem ser recuperados com a chave." }
  ],
  "13": [
    { q: "No modelo de Responsabilidade Compartilhada, quem protege os dados e configurações do cliente?", options: ["Somente o provedor cloud", "Somente o governo", "O próprio cliente", "Ninguém, é automático"], correct: 2, explain: "A cloud protege a infraestrutura; o cliente é responsável por seus próprios dados e configurações." },
    { q: "Em um Dockerfile seguro, por que criar um usuário não-root com useradd?", options: ["Para economizar espaço em disco", "Para evitar que o container rode com privilégios administrativos", "Para acelerar o build", "É apenas estética"], correct: 1, explain: "Rodar como usuário não-root reduz o impacto caso o container seja comprometido." },
    { q: "Um bucket com documentos de clientes está aberto na internet. De quem é a responsabilidade pela configuração?", options: ["Do cliente da nuvem", "Do provedor sozinho", "Do navegador do visitante", "De ninguém"], correct: 0, explain: "Configurar acesso e proteger dados é papel do cliente." },
    { q: "Um Security Group libera a porta 22 para 0.0.0.0/0. O que isso significa?", options: ["SSH exposto para qualquer IP da internet", "SSH bloqueado", "Só a rede interna acessa", "A porta está fechada"], correct: 0, explain: "Restrinja a origem aos IPs que realmente precisam." },
    { q: "Um e-mail corporativo na nuvem (como Google Workspace) é um exemplo de:", options: ["SaaS", "IaaS", "PaaS", "Hardware local"], correct: 0, explain: "No SaaS você usa o software pronto e cuida de dados e acessos." }
  ],
  "14": [
    { q: "O que significa SIEM?", options: ["Security Incident Exploit Management", "Security Information and Event Management", "System Integrity and Event Monitoring", "Secure Internet Endpoint Manager"], correct: 1, explain: "SIEM = Security Information and Event Management, a plataforma central de correlação de logs de um SOC." },
    { q: "O framework MITRE ATT&CK é usado principalmente para:", options: ["Gerar senhas fortes", "Mapear táticas e técnicas de adversários", "Substituir o firewall", "Criptografar backups"], correct: 1, explain: "MITRE ATT&CK cataloga táticas e técnicas reais de adversários, usado para mapear detecções." },
    { q: "O SIEM mostra 200 logins com falha e depois um sucesso na mesma conta. O que fazer primeiro?", options: ["Investigar como possível força bruta", "Ignorar, pois houve sucesso", "Apagar os logs", "Desligar o SIEM"], correct: 0, explain: "Sucesso após muitas falhas é um sinal clássico de senha descoberta." },
    { q: "Qual é a ordem correta numa resposta a incidente?", options: ["Conter, erradicar e recuperar", "Recuperar, ignorar e conter", "Erradicar, apagar logs e publicar", "Recuperar antes de conter"], correct: 0, explain: "Primeiro se impede que o problema se espalhe." },
    { q: "Um alerta disparou, mas era a tarefa de backup programada. Como classificar?", options: ["Falso positivo", "Verdadeiro positivo", "Falso negativo", "Incidente crítico"], correct: 0, explain: "Falso positivo é um alerta sem ameaça real." }
  ],
  "15": [
    { q: "O que é 'beaconing' em um C2 (Command and Control)?", options: ["Um tipo de firewall", "Comunicação periódica da vítima com o servidor do atacante", "Um protocolo de e-mail", "Um antivírus"], correct: 1, explain: "Beaconing é o check-in periódico que a máquina comprometida faz com o servidor de C2." },
    { q: "Qual a principal diferença entre Red Team e Pentest tradicional?", options: ["Red Team é sempre mais rápido", "Red Team testa a detecção e resposta da organização inteira", "Pentest não usa ferramentas", "Não há diferença"], correct: 1, explain: "Red Team simula um adversário real testando pessoas, processos e tecnologia — não só falhas técnicas." },
    { q: "Num exercício de Red Team, o que se quer testar principalmente?", options: ["A capacidade de detectar e responder", "A velocidade da internet", "A quantidade de antivírus instalados", "O layout do site"], correct: 0, explain: "O Red Team simula um adversário para avaliar a defesa." },
    { q: "Um analista vê consultas DNS enormes e frequentes para um domínio desconhecido. Qual suspeita?", options: ["DNS Tunneling", "Atualização de relógio", "Cabo com defeito", "Bucket público"], correct: 0, explain: "Dados podem ser escondidos dentro de consultas DNS." },
    { q: "O uso estranho do certutil para baixar arquivos é um exemplo de:", options: ["Living off the Land (LOLBins)", "Criptografia assimétrica", "Phishing por SMS", "Backup incremental"], correct: 0, explain: "São binários legítimos do sistema usados de forma maliciosa." }
  ],
  "16": [
    { q: "Você quer mostrar um projeto a um recrutador. O que mais ajuda?", options: ["Repositório com README explicando objetivo, uso e limites", "Só um print sem código", "O código copiado sem entender", "Um arquivo compactado sem descrição"], correct: 0, explain: "Documentar mostra que você entende o que fez." },
    { q: "Seu repositório tem uma chave de API no código. O que fazer?", options: ["Revogar a chave e usar variável de ambiente", "Só apagar a linha no próximo commit", "Deixar, pois ninguém vê", "Renomear a variável"], correct: 0, explain: "O histórico do Git guarda a chave; ela precisa ser trocada." },
    { q: "Antes de publicar um scanner de portas, o que incluir no README?", options: ["Aviso de uso apenas em ambientes autorizados", "IPs de empresas para testar", "Sua senha do GitHub", "Nada, o código basta"], correct: 0, explain: "Deixe claro o uso legal e os limites da ferramenta." },
    { q: "Um sistema monta a consulta SQL juntando texto digitado pelo usuário. Qual correção?", options: ["Usar prepared statements", "Esconder o campo", "Aumentar o servidor", "Trocar a cor do botão"], correct: 0, explain: "Parâmetros separam os dados do comando." },
    { q: "Um projeto está pronto quando:", options: ["Roda do zero seguindo o README e você sabe explicar cada parte", "Tem o maior número de linhas", "Funcionou uma vez só no seu computador", "Foi copiado e não deu erro"], correct: 0, explain: "Se outra pessoa consegue rodar e você consegue explicar, ele conta como portfólio." }
  ],
  "17": [
    { q: "Alguém do suporte de TI quer migrar para segurança. Qual caminho é mais realista?", options: ["Laboratórios, projetos documentados e uma certificação de entrada", "Começar pela CISSP", "Esperar uma vaga de CISO", "Estudar só teoria"], correct: 0, explain: "A base prática abre a primeira oportunidade." },
    { q: "Qual área monitora e investiga alertas de segurança no dia a dia?", options: ["SOC", "Design gráfico", "GRC exclusivamente", "Vendas"], correct: 0, explain: "O analista de SOC faz a triagem dos alertas." },
    { q: "Qual área trata de LGPD, ISO 27001 e auditorias?", options: ["GRC", "Red Team", "Forense de memória", "Desenvolvimento de exploits"], correct: 0, explain: "GRC significa Governança, Risco e Compliance." },
    { q: "Uma vaga júnior pede análise de logs. Como demonstrar isso sem experiência formal?", options: ["Publicar o relatório de um laboratório que você analisou", "Dizer apenas que gosta da área", "Listar ferramentas que nunca usou", "Copiar o relatório de outra pessoa"], correct: 0, explain: "Evidência do que você fez vale mais que uma lista." },
    { q: "Por que praticar em plataformas como TryHackMe ou PortSwigger Academy?", options: ["São ambientes feitos para treinar de forma legal", "Permitem atacar qualquer site", "Substituem a autorização de empresas", "Servem só para quem é avançado"], correct: 0, explain: "Laboratórios próprios para treino evitam atingir sistemas de terceiros." }
  ],
  "14R": [
    {"q": "Um PC começa a cifrar arquivos agora. Qual a primeira ação?", "options": ["Isolar o PC da rede", "Formatar na hora", "Pagar o resgate", "Esperar o fim do dia"], "correct": 0, "explain": "Conter antes de o estrago se espalhar."},
    {"q": "Em que fase se testa o backup?", "options": ["Preparação", "Contenção", "Erradicação", "Só depois do ataque"], "correct": 0, "explain": "Backup sem teste é esperança."},
    {"q": "Restaurar antes de fechar a entrada causa o quê?", "options": ["O ataque pode se repetir", "Nada", "Mais velocidade", "Multa automática"], "correct": 0, "explain": "Primeiro erradicar."},
    {"q": "A ANPD indica comunicar incidente com risco relevante em:", "options": ["3 dias úteis", "1 hora", "30 dias corridos", "1 ano"], "correct": 0, "explain": "Salvo prazo em lei específica."},
    {"q": "Para que serve a fase pós-incidente?", "options": ["Aprender e mudar o que falhou", "Achar um culpado", "Apagar os registros", "Encerrar o backup"], "correct": 0, "explain": "O objetivo é não repetir."},
  ],
  "14P": [
    {"q": "O que o SPF verifica?", "options": ["Se o servidor pode enviar por aquele domínio", "Se o texto é verdadeiro", "Se o anexo tem vírus", "Se o usuário leu"], "correct": 0, "explain": "É uma autorização publicada no DNS."},
    {"q": "O DKIM acrescenta à mensagem:", "options": ["Uma assinatura do domínio", "Um antivírus", "Uma senha", "Um cadeado no navegador"], "correct": 0, "explain": "A chave pública fica no DNS."},
    {"q": "p=reject no DMARC pede para:", "options": ["Recusar a mensagem que não passa", "Aceitar tudo", "Só observar", "Apagar o domínio"], "correct": 0, "explain": "none observa, quarantine separa, reject recusa."},
    {"q": "Em loja.example.pagar.golpe.example, o domínio dono é:", "options": ["golpe.example", "loja.example", "example.pagar", "pagar.loja"], "correct": 0, "explain": "Vale o final do nome."},
    {"q": "SPF, DKIM e DMARC passaram. O e-mail é seguro?", "options": ["Não necessariamente", "Sim, sempre", "Sim, se tiver logotipo", "Só de manhã"], "correct": 0, "explain": "O golpista pode configurar o próprio domínio."},
  ],
  "14W": [
    {"q": "Qual evento indica falha de logon?", "options": ["4625", "4624", "4720", "1102"], "correct": 0, "explain": "4624 é sucesso."},
    {"q": "Logon do tipo 10 significa:", "options": ["Área de Trabalho Remota", "Teclado local", "Pasta compartilhada", "Desligamento"], "correct": 0, "explain": "RemoteInteractive."},
    {"q": "O evento 1102 merece atenção porque:", "options": ["O log de auditoria foi apagado", "Uma impressora parou", "Alguém fez logoff", "O relógio mudou"], "correct": 0, "explain": "Apagar rastro é sinal de alerta."},
    {"q": "Para que serve uma GPO?", "options": ["Aplicar configurações a usuários e computadores", "Aumentar o disco", "Cifrar e-mails", "Criar sites"], "correct": 0, "explain": "Gestão centralizada."},
    {"q": "No Kerberos, quem emite os bilhetes?", "options": ["O KDC no controlador de domínio", "O roteador", "O navegador", "O antivírus"], "correct": 0, "explain": "Primeiro o TGT, depois os de serviço."},
  ],
  "18": [
    {"q": "O que é um CVE?", "options": ["O identificador de uma vulnerabilidade", "Um antivírus", "Um tipo de firewall", "Uma certificação"], "correct": 0, "explain": "Cada falha recebe o seu."},
    {"q": "Nota CVSS 9,3 é classificada como:", "options": ["Crítica", "Alta", "Média", "Baixa"], "correct": 0, "explain": "De 9,0 a 10,0."},
    {"q": "O que mais pesa junto com a nota?", "options": ["Exposição e exploração conhecida", "A cor do alerta", "O nome do produto", "O dia da semana"], "correct": 0, "explain": "O contexto muda a prioridade."},
    {"q": "Qual não é uma função do NIST CSF 2.0?", "options": ["Vender", "Governar", "Detectar", "Recuperar"], "correct": 0, "explain": "São governar, identificar, proteger, detectar, responder e recuperar."},
    {"q": "Comprar um seguro contra o risco é:", "options": ["Transferir o risco", "Eliminar o risco", "Ignorar o risco", "Criar o risco"], "correct": 0, "explain": "Outras opções: reduzir, aceitar, evitar."},
  ],
  "19": [
    {"q": "Dizer o que a pessoa pode fazer é:", "options": ["Autorização", "Autenticação", "Criptografia", "Backup"], "correct": 0, "explain": "Autenticação prova quem é."},
    {"q": "Alguém saiu da empresa. A conta deve ser:", "options": ["Desativada", "Mantida por garantia", "Passada a um colega", "Divulgada"], "correct": 0, "explain": "Conta órfã é porta aberta."},
    {"q": "Segundo o NIST, a troca de senha deve ser exigida:", "options": ["Quando há sinal de comprometimento", "Todo mês", "Toda semana", "Nunca, em nenhum caso"], "correct": 0, "explain": "Sem troca periódica obrigatória."},
    {"q": "Injeção de prompt é:", "options": ["Um texto que muda o comportamento do modelo", "Um cabo com defeito", "Uma injeção SQL em impressora", "Um tipo de backup"], "correct": 0, "explain": "Pode vir escondida em um documento."},
    {"q": "Um assistente de IA com acesso ao e-mail deve:", "options": ["Pedir confirmação antes de agir", "Ter acesso total", "Guardar todas as senhas", "Executar qualquer pedido"], "correct": 0, "explain": "Menor privilégio e revisão humana."},
  ],
};
