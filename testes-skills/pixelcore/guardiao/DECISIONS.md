# Decisões: guardião do castelo (original, fan project DOOM PROTOCOL)

- **Deliverable:** character (folha: 4 vistas + ciclo de patrulha), GIF de 8 quadros-chave.
- **Quadro:** 192×160 px internos, mostrado a 4×. Reduzido de 320×320 porque o WebGL2 por software (SwiftShader) deste ambiente travava no tamanho maior.
- **Input:** só palavras. Guardião original de armadura de aço, tabardo verde-escuro, viseira dourada e alabarda. Nenhum personagem da Marvel.
- **Palette:** aço, verde, ferro, ouro (acento raro: viseira e fivela), madeira (haste), papel neutro.
- **Anchor:** none
- **Loops:** caminhada de 4 s com 2 passadas; 8 quadros-chave (a cada 0,5 s).
- **Fora de escopo:** `round.mjs --handover` (rodadas de olhar com orçamento de 30 min) e gravação de vídeo completa: lenta demais em GL por software. O motor (`engine/`, 146 arquivos) foi removido da pasta; `new-project.mjs --kind character` o recria.
