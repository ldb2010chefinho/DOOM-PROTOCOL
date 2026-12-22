# Decisões: guardião do castelo (original, fan project DOOM PROTOCOL)

- **Deliverable:** character — folha com 4 vistas (frente, 3/4, lado, costas) e ciclo de patrulha de 2 passadas em 4 s. Entrega: GIF e MP4 do ciclo, folha PNG.
- **Budget:** 45 min (a skill dá 30–45 para uma folha); primeira versão completa até ~min 18.
- **Frame:** 192×160 px internos, saída a 4×. A menor coisa que precisa ler é o visor dourado (3 px) numa figura de 57 px (36 % do lado menor). Câmera fixa, vista de folha. Tamanho reduzido porque o WebGL2 por software deste ambiente não fecha 320×320.
- **Input:** só palavras: "guardiões inspirados nos doombots e nas bruxas da Latveria", bruxa com máscara cinza. Dois originais, sem copiar personagem da Marvel: autômato de cúpula de aço com duas lentes verdes e antena (ideia de sentinela mecânica); bruxa de capuz cônico verde, máscara cinza de aço com olhos dourados, manto longo e cajado com argola dourada.
- **Palette:** aço (5), verde (5), ferro (4), ouro (4, acento raro: olhos e debrum da bruxa, rebite do autômato), brilho verde das lentes (4), madeira (4), sombra (3), máscara cinza (5), papel (10). Abaixo de 80 de 256.
- **Sound:** nenhum.
- **Anchor:** none
- **Views:** folha: linha 1 autômato (frente, 3/4, lado, costas), linha 2 bruxa. Modo `?anim=1`: as duas caminhando, grandes.
- **Cells:** folha 4×2 de 48×80, figuras ~59 px; animação 2×1 de 96×160.
- **Parts:** autômato: cúpula, lentes, grade, antena, ombros de placa, rebite. Bruxa: capuz, máscara, órbitas, olhos, cajado, argola, debrum.
- **Loops:** 4 s, 2 passadas, as duas defasadas meia passada; 40 quadros a 10 fps, saída a 4×.
- **Out of scope:** sombras projetadas, som, cenário. Limites medidos: vista 3/4 da bruxa reprova o teste de rosto; as pernas da bruxa ficam sob o manto (de propósito).
