// Desafios da máquina virtual. As respostas ficam como SHA-256 para não entregar de bandeja.
export interface Desafio { id: string; titulo: string; pedido: string; dica: string; resposta: string }

export const DESAFIOS: Desafio[] = [
  {"id": "oculto", "titulo": "Arquivo escondido", "pedido": "Há um arquivo na sua pasta que o ls comum não mostra. O que está escrito nele?", "dica": "Arquivos que começam com ponto são ocultos. Procure a opção do ls que mostra todos.", "resposta": "e0abea0c4e498dc90e0ca68fc8a79e65618dc4b6869a4ef353debd5769d03f60"},
  {"id": "log", "titulo": "Quem atacou?", "pedido": "Em /var/log/auth.log alguém tentou adivinhar uma senha muitas vezes e depois entrou. Qual é o IP?", "dica": "grep filtra linhas. Procure por Failed e veja qual endereço se repete.", "resposta": "a6353bfbe92ae34a8544b367820743d0175595f96dcad8b904c39583f24c3eec"},
  {"id": "permissao", "titulo": "Sem permissão", "pedido": "Execute o script tarefas/relatorio.sh. Qual código ele mostra?", "dica": "Veja as permissões com ls -l. Falta a de execução.", "resposta": "f063e5ac32b1cd1c29fe7e39a1ed9ca7e4775ea103194656a78bc0abba8d0052"},
  {"id": "processo", "titulo": "Intruso rodando", "pedido": "Existe um processo que não deveria estar ali. Qual é o nome do arquivo dele?", "dica": "Liste os processos e desconfie do que roda a partir de /tmp.", "resposta": "510d2f176adc297b27a6e8050cec419338df0bf323aa0ac13f0fd9c0ecfa54ae"},
  {"id": "porta", "titulo": "Porta aberta", "pedido": "Um serviço local está escutando numa porta. Conecte-se a ele. O que ele responde?", "dica": "netstat -tln mostra as portas. Depois use nc 127.0.0.1 PORTA.", "resposta": "f921c9a6b15833000f735d3e352d90c8ab61d8891eec2f32ab40a67a49565d45"},
];
