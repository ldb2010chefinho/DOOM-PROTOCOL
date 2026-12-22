// Desafios da máquina virtual. As respostas ficam como SHA-256 para não entregar de bandeja.
export interface Desafio { id: string; titulo: string; pedido: string; dica: string; resposta: string }

export const DESAFIOS: Desafio[] = [
  {"id": "oculto", "titulo": "Arquivo escondido", "pedido": "Há um arquivo na sua pasta que o ls comum não mostra. O que está escrito nele?", "dica": "Arquivos que começam com ponto são ocultos. Procure a opção do ls que mostra todos.", "resposta": "e0abea0c4e498dc90e0ca68fc8a79e65618dc4b6869a4ef353debd5769d03f60"},
  {"id": "log", "titulo": "Quem atacou?", "pedido": "Em /var/log/auth.log alguém tentou adivinhar uma senha muitas vezes e depois entrou. Qual é o IP?", "dica": "grep filtra linhas. Procure por Failed e veja qual endereço se repete.", "resposta": "a6353bfbe92ae34a8544b367820743d0175595f96dcad8b904c39583f24c3eec"},
  {"id": "permissao", "titulo": "Sem permissão", "pedido": "Execute o script tarefas/relatorio.sh. Qual código ele mostra?", "dica": "Veja as permissões com ls -l. Falta a de execução.", "resposta": "f063e5ac32b1cd1c29fe7e39a1ed9ca7e4775ea103194656a78bc0abba8d0052"},
  {"id": "processo", "titulo": "Intruso rodando", "pedido": "Existe um processo que não deveria estar ali. Qual é o nome do arquivo dele?", "dica": "Liste os processos e desconfie do que roda a partir de /tmp.", "resposta": "510d2f176adc297b27a6e8050cec419338df0bf323aa0ac13f0fd9c0ecfa54ae"},
  {"id": "porta", "titulo": "Porta aberta", "pedido": "Um serviço local está escutando numa porta. Conecte-se a ele. O que ele responde?", "dica": "netstat -tln mostra as portas. Depois use nc 127.0.0.1 PORTA.", "resposta": "f921c9a6b15833000f735d3e352d90c8ab61d8891eec2f32ab40a67a49565d45"},
  {"id": "soc", "titulo": "Alerta no site", "pedido": "Em soc/acessos.log um endereço varreu o servidor. Qual arquivo ele conseguiu baixar?", "dica": "Filtre com grep pelo código 200 e compare os endereços.", "resposta": "1c2e5f1c54535b9f1461e13060808b3b17c9d13e8657864ef69b96e919008404"},
  {"id": "incidente", "titulo": "Arquivos trancados", "pedido": "Na pasta incidente há um registro. Qual conta executou o programa que cifrou os arquivos?", "dica": "Procure a linha do cifrador em processos.log.", "resposta": "480dad84808c6a20151c647cae36f2314af40c1e4552f3f4b748fd7c596cca88"},
  {"id": "phishing", "titulo": "E-mail suspeito", "pedido": "Leia phishing/email.txt. De qual domínio a mensagem realmente saiu?", "dica": "Compare o From com o Return-Path.", "resposta": "f413fc22e1c0278db69ed6ee59a5c9996140e90148a7461a3d3905ce61e2dcd0"},
];
