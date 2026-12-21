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
    { q: "Qual tipo de hacker atua sem autorização, mas reporta as falhas encontradas depois?", options: ["White Hat", "Black Hat", "Grey Hat", "Script Kiddie"], correct: 2, explain: "Grey Hat age numa zona cinzenta: sem autorização formal, mas com intenção de reportar, não explorar maliciosamente." }
  ],
  "02": [
    { q: "Qual componente armazena dados apenas temporariamente, perdendo tudo ao desligar?", options: ["SSD", "RAM", "HD", "BIOS"], correct: 1, explain: "RAM é memória volátil — perde os dados assim que a energia é cortada." },
    { q: "Qual firmware moderno substitui a BIOS tradicional e oferece Secure Boot?", options: ["UEFI", "POST", "NIC", "PCIe"], correct: 0, explain: "UEFI é a evolução da BIOS, com suporte a discos maiores e Secure Boot." }
  ],
  "03": [
    { q: "No Linux, qual comando lista arquivos incluindo os ocultos?", options: ["dir", "ls -la", "cat", "pwd"], correct: 1, explain: "A flag -a do ls mostra também arquivos ocultos (que começam com ponto)." },
    { q: "O valor de permissão 755 em chmod significa:", options: ["rwxr-xr-x", "rwxrwxrwx", "rw-r--r--", "rwx------"], correct: 0, explain: "7=rwx (dono), 5=r-x (grupo), 5=r-x (outros) → rwxr-xr-x." }
  ],
  "04": [
    { q: "Qual protocolo de transporte garante entrega confiável com handshake de 3 vias?", options: ["UDP", "ICMP", "TCP", "ARP"], correct: 2, explain: "TCP usa o 3-way handshake (SYN, SYN-ACK, ACK) para garantir entrega confiável." },
    { q: "Qual porta padrão é usada pelo HTTPS?", options: ["80", "443", "21", "22"], correct: 1, explain: "HTTPS usa a porta 443 por padrão; a 80 é do HTTP sem criptografia." }
  ],
  "05": [
    { q: "Qual linguagem é mais associada a desenvolvimento de exploits e engenharia reversa de baixo nível?", options: ["Python", "SQL", "C/C++", "HTML"], correct: 2, explain: "C/C++ trabalha próximo do hardware e memória, essencial para exploits e engenharia reversa." },
    { q: "Qual linguagem é citada como usada em Red Team e post-exploitation no Windows?", options: ["Python", "PowerShell", "SQL", "Go"], correct: 1, explain: "PowerShell é nativo do Windows e amplamente usado em operações de Red Team na plataforma." }
  ],
  "06": [
    { q: "Qual módulo Python foi usado no curso para criptografia simétrica (AES) via Fernet?", options: ["hashlib", "cryptography", "secrets", "socket"], correct: 1, explain: "A classe Fernet, usada para AES simétrico, vem do pacote 'cryptography'." },
    { q: "Em Python, o que significa `s.connect_ex((ip, porta))` retornar 0?", options: ["Que a porta está fechada", "Que houve erro de DNS", "Que a conexão foi bem-sucedida (porta aberta)", "Que o host está offline"], correct: 2, explain: "connect_ex retorna 0 quando a conexão é estabelecida com sucesso — ou seja, a porta está aberta." }
  ],
  "07": [
    { q: "Qual vulnerabilidade permite injetar scripts maliciosos que rodam no navegador da vítima?", options: ["SQL Injection", "XSS", "CSRF", "SSRF"], correct: 1, explain: "XSS (Cross-Site Scripting) injeta e executa script no contexto do navegador da vítima." },
    { q: "Qual é a defesa primária contra SQL Injection?", options: ["Escapar HTML", "Prepared Statements", "Usar cookies HttpOnly", "Aumentar o timeout"], correct: 1, explain: "Prepared Statements separam código SQL de dados, prevenindo a injeção na origem." }
  ],
  "08": [
    { q: "Qual flag do Nmap faz um scan silencioso baseado só no primeiro pacote do handshake?", options: ["-sU", "-A", "-sS", "-F"], correct: 2, explain: "-sS é o SYN stealth scan: nunca completa o handshake TCP." },
    { q: "No Metasploit, qual comando define o alvo remoto do exploit?", options: ["set LHOST", "set RHOSTS", "use exploit", "show payloads"], correct: 1, explain: "RHOSTS define o(s) Remote Host(s), ou seja, o alvo do ataque." }
  ],
  "09": [
    { q: "O que o bit SUID permite quando aplicado a um binário?", options: ["Executar como o dono do arquivo", "Apenas leitura para todos", "Bloquear a exclusão do arquivo", "Executar sempre como root"], correct: 0, explain: "SUID faz o binário rodar com as permissões do seu dono, não de quem o executa." },
    { q: "Qual comando mostra pacotes de rede sendo capturados em tempo real?", options: ["top", "tcpdump", "df -h", "crontab -e"], correct: 1, explain: "tcpdump captura e exibe o tráfego de rede em tempo real diretamente no terminal." }
  ],
  "10": [
    { q: "No Password Manager do curso, qual técnica derivou a chave a partir da senha mestre?", options: ["MD5 simples", "PBKDF2", "Base64", "ROT13"], correct: 1, explain: "PBKDF2HMAC deriva uma chave criptográfica forte a partir da senha mestre e de um salt." },
    { q: "No Scanner de Portas com threads, o que evita condição de corrida na lista de resultados?", options: ["Um dicionário comum", "threading.Lock", "Uma fila FIFO manual", "Nada, threads não competem"], correct: 1, explain: "O threading.Lock garante que apenas uma thread por vez escreva na lista compartilhada." }
  ],
  "11": [
    { q: "Qual comando SQL remove permissões antes concedidas a um usuário?", options: ["GRANT", "REVOKE", "DROP", "DELETE"], correct: 1, explain: "REVOKE retira permissões previamente concedidas com GRANT." },
    { q: "Qual técnica de SQL Injection usa atrasos (ex: SLEEP) para confirmar a falha sem retorno visível?", options: ["Union-based", "Error-based", "Time-based", "Blind Boolean"], correct: 2, explain: "Time-based injection mede o atraso de resposta para inferir se a injeção funcionou." }
  ],
  "12": [
    { q: "Qual algoritmo de hash é considerado quebrado e não deve mais ser usado para segurança?", options: ["SHA-256", "SHA-3", "MD5", "bcrypt"], correct: 2, explain: "MD5 tem colisões conhecidas e é considerado inseguro para fins criptográficos." },
    { q: "Criptografia assimétrica se caracteriza por usar:", options: ["A mesma chave para cifrar e decifrar", "Duas chaves — pública e privada", "Apenas hashes irreversíveis", "Nenhuma chave"], correct: 1, explain: "Assimétrica usa um par de chaves matematicamente relacionadas: uma pública, uma privada." }
  ],
  "13": [
    { q: "No modelo de Responsabilidade Compartilhada, quem protege os dados e configurações do cliente?", options: ["Somente o provedor cloud", "Somente o governo", "O próprio cliente", "Ninguém, é automático"], correct: 2, explain: "A cloud protege a infraestrutura; o cliente é responsável por seus próprios dados e configurações." },
    { q: "Em um Dockerfile seguro, por que criar um usuário não-root com useradd?", options: ["Para economizar espaço em disco", "Para evitar que o container rode com privilégios administrativos", "Para acelerar o build", "É apenas estética"], correct: 1, explain: "Rodar como usuário não-root reduz o impacto caso o container seja comprometido." }
  ],
  "14": [
    { q: "O que significa SIEM?", options: ["Security Incident Exploit Management", "Security Information and Event Management", "System Integrity and Event Monitoring", "Secure Internet Endpoint Manager"], correct: 1, explain: "SIEM = Security Information and Event Management, a plataforma central de correlação de logs de um SOC." },
    { q: "O framework MITRE ATT&CK é usado principalmente para:", options: ["Gerar senhas fortes", "Mapear táticas e técnicas de adversários", "Substituir o firewall", "Criptografar backups"], correct: 1, explain: "MITRE ATT&CK cataloga táticas e técnicas reais de adversários, usado para mapear detecções." }
  ],
  "15": [
    { q: "O que é 'beaconing' em um C2 (Command and Control)?", options: ["Um tipo de firewall", "Comunicação periódica da vítima com o servidor do atacante", "Um protocolo de e-mail", "Um antivírus"], correct: 1, explain: "Beaconing é o check-in periódico que a máquina comprometida faz com o servidor de C2." },
    { q: "Qual a principal diferença entre Red Team e Pentest tradicional?", options: ["Red Team é sempre mais rápido", "Red Team testa a detecção e resposta da organização inteira", "Pentest não usa ferramentas", "Não há diferença"], correct: 1, explain: "Red Team simula um adversário real testando pessoas, processos e tecnologia — não só falhas técnicas." }
  ],
  "16": [
    { q: "Qual dupla de tecnologias foi usada no projeto 'Chat Criptografado' da lista de 15 projetos?", options: ["Python + AES", "PHP + MySQL", "HTML + CSS", "Go + Docker"], correct: 0, explain: "O Chat Criptografado combina sockets em Python com criptografia AES em trânsito." },
    { q: "O projeto 'Sistema SQL com Defesa' tem como foco principal:", options: ["Design de interface", "SQL Injection e defesa em camadas", "Redes sociais", "Machine Learning"], correct: 1, explain: "Esse projeto consolida prepared statements, ORM e princípio do menor privilégio contra SQL Injection." }
  ],
  "17": [
    { q: "Qual certificação é apontada como fundamentos amplos para iniciantes?", options: ["OSCP", "CISSP", "CompTIA Security+", "CEH"], correct: 2, explain: "CompTIA Security+ é a certificação de entrada com fundamentos amplos de segurança." },
    { q: "No roadmap do curso, a OSCP é classificada como:", options: ["Iniciante", "Intermediária", "Avançada (pentest técnico hands-on)", "Não é mencionada"], correct: 2, explain: "OSCP exige exploração prática hands-on e é classificada como certificação avançada no roadmap." }
  ]
};
