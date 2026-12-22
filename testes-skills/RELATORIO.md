# Relatório do teste de skills — DOOM PROTOCOL

Data: 2026-12-21 · Branch: `teste-skills` · Rodada 2 (reescrito; a rodada 1 falhou porque nenhuma skill estava visível)

## Resumo

| # | Skill | Instalada? | Resultado | Vale manter? |
|---|---|---|---|---|
| 1 | unslop | sim | Auditoria completa da Home e do Módulo 04, 19 sinais, sem alterar código | **Sim** |
| 2 | impeccable | sim, lida do disco (clone de `pbakaus/impeccable`, `.claude/skills/impeccable`) | Crítica da Home e do Módulo 04 com o detector dela (25–30 achados por página); 3 melhorias aplicadas, detector caiu para 1–2 por página | **Sim**, o detector mede o que a unslop só aponta |
| 3 | dimensional-drawing | sim | Folha técnica do card de módulo, monocromática, 9 variáveis de espaçamento | **Sim**, para documentar componentes |
| 4 | pixelcore | sim, lida do disco (clone de `xikhar/pixelcore`, `skills/pixelcore`) | Guardião original (elmo de aço, tabardo verde, viseira dourada, alabarda): folha com 4 vistas + GIF de patrulha de 8 quadros-chave | **Sim, com ressalva**: pesado em GL por software |
| 5 | anatomy | sim | Figura interativa isométrica do handshake TCP, tema escuro e claro | **Sim**, mas custa caro (ver abaixo) |

Segurança: li o SKILL.md de unslop, dimensional-drawing e anatomy antes de usar. Nenhum pede chaves,
envio de dados para fora ou exclusão de arquivos. A anatomy menciona publicar em uma galeria pública
(`scripts/publish.mjs`) **só se o usuário pedir**; não publiquei nada. As skills impeccable e pixelcore
não apareceram como plugins na sessão; na rodada 3 foram clonadas em pasta temporária fora do projeto
e seguidas direto do disco (ver seções 2 e 4). Li os dois SKILL.md: nenhum pede chaves, envio de dados nem exclusão de arquivos.

## 1. unslop — auditoria (sem mexer no código)

Arquivo: `01-unslop-auditoria.md`. Prints do estado atual: `shots/home-top.png`, `shots/modulo-top.png`.

- Modo recomendado pela skill: **polish** (direção visual já é própria; slop leve a moderado).
- Maiores achados: hero sem botão de ação principal (5+ elementos antes de qualquer ação); caixa alta com
  tracking largo em quase tudo; 22 tamanhos de fonte; brilho (`text-shadow`, halos) e movimento decorativo
  (máscara flutuando, tilt 3D no card, shimmer); verde como único acento, sem hierarquia com o ouro;
  emoji nos badges; 16 espaçamentos fora da grade de 4 px; tags de nível de larguras diferentes na barra lateral.
- Pontos fortes: a skill obriga a escrever uma direção (produto, caráter, mundo, momentos, assinatura)
  antes de mexer, e traz lista de sinais objetiva (`signs.md`). Pede confirmação antes de editar, o que
  encaixa bem com revisão humana.
- Limite: o conselho "uma só cor de acento" briga um pouco com o tema (verde + ouro + aço); a decisão final é humana.

## 2. impeccable — crítica da Home e do Módulo 04 (rodada 3)

Fonte: `pbakaus/impeccable`, pasta `.claude/skills/impeccable`, lida do disco. O SKILL.md manda rodar `impeccable context`
e a crítica (`reference/critique.md`); o launcher só tenta baixar um binário do GitHub Releases se faltar, o que não foi
preciso. Uma conexão a `impeccable.style` foi recusada pelo proxy (telemetria/docs); nada foi enviado.
Pulei: a crítica pede dois sub-agentes isolados e snapshot em `.impeccable/critique/`; fiz a avaliação A (revisão de design)
e a B (`impeccable detect` na página renderizada, 1440 e 390 px) no mesmo contexto, sem persistir snapshot. Sem `PRODUCT.md`
(a skill pede `init` primeiro para trabalho novo; aqui era refinamento, então segui).

Achados do detector (únicos por página): contraste baixo (rodapé 2,6:1, aviso de fã 1,6:1, kbd da busca 2,0:1, comentários
de código 4,1:1), faixa lateral de 3 px em `.card`/`.module-card`/`.alert`, card dentro de card (`.table-wrap`), glow de
texto dourado, listras repetidas decorativas (scanline), linha longa no aviso, viúvas ("afiliação.").

**As 3 melhorias aplicadas** (`src/styles/refino.css`, `style.css`, `doom-theme.css`):
1. **Contraste**: textos apagados (rodapé, aviso de fã, kbd da busca, rótulos, comentários de código) subiram para 4,5:1 ou mais.
2. **Sem faixa lateral nem card dentro de card**: removi os `::before` de 3 px, o alerta ganhou borda cheia, tabela dentro de card sem moldura própria.
3. **Sem glow nem listras**: removi `text-shadow` dourado/verde e o `repeating-linear-gradient` da scanline; medida de leitura de 72ch e `text-wrap: pretty/balance`.

Depois: o detector acusa só `overused-font` (Inter) e, no Módulo 04, `em-dash-overuse` (11 travessões, conteúdo da aula, que não toquei).
Prints: `shots/impeccable/antes-*.png` e `depois-*.png`. Smoke em 18 rotas x 390/1440 px: sem overflow, sem erro de console.
Limite: a regra "um acento só" e "sem kicker" brigam com o tema Latveria; mantive verde + ouro + aço.

## 3. dimensional-drawing — card de módulo

Arquivos: `dimensional-drawing/card-modulo.html` (abre direto no navegador) e `card-modulo.png`
(`shots/dimensional-card-modulo.png`). Medi o `.module-card` real (1440 px, Playwright): 254 × 170,9 px,
padding 20/20/18, gap 10, cantos assimétricos 2/12/2/12, check de 20 px a 16 px do canto, tag de 27,7 px.

- Sheet com: planta cotada (S1…S7, H1…H4, W, Z1), vista explodida em 5 camadas, envelope da sombra do hover,
  detalhe do botão de conclusão, detalhe da tag, padrão de cantos e 4 tabelas de variáveis.
- Sem marca, sem cor (cinzas), sem conteúdo real nos slots, como a skill exige.
- **Achados úteis para o projeto:** (a) padding inferior de 18 px fora da grade de 4; (b) área de toque do
  check = 20 px, abaixo dos 44 px recomendados; (c) card sem `min-height`.
- Ressalva: o kit da skill vem em inglês e com texto fixo (`NOTES:`); traduzi no script de montagem.
  Levou algumas iterações para as vistas não se sobreporem. Fonte Arimo cai para Helvetica/Arial offline.

## 4. pixelcore — trupe de guardiões (rodada 4, fluxo completo)

Fonte: `xikhar/pixelcore`, `skills/pixelcore`, lida do disco. Pedido: refinar e refazer o teste inteiro; guardiões inspirados em
sentinelas mecânicas e feiticeiras da Latveria, bruxa com máscara cinza. Resultado em `testes-skills/pixelcore/guardioes/`:
`patrulha.gif` e `patrulha.mp4` (40 quadros, ciclo de 4 s), `folha-vistas.png` (4 vistas de cada), `main.js`, `DECISIONS.md`.

- **Autômato de aço:** cúpula riveteada, duas lentes verdes, antena, ombros de placa, pernas de ferro.
- **Bruxa:** capuz cônico verde, **máscara cinza de aço** com olhos dourados, manto longo, cajado com argola dourada.
- Dois originais; nada copiado de personagem da Marvel.

Fluxo da skill seguido: relógio (45 min), `DECISIONS.md`, 8 rodadas de olhar com notas, lista de olhar toda marcada, `--complete`,
captura com `record.mjs --gif`, checagem de laço e `--handover`.
**Medido:** laço fecha (`SEAM OK`, t=T idêntico a t=0). Autômato: todas as vistas leem. Bruxa: frente, lado e costas leem; a vista
**3/4 reprova** o teste de rosto da skill (olho dourado sobre máscara cinza, sem marca mais escura que a pele) e, no clipe, o rosto
falha em 50 % das amostras (era 100 % antes da máscara). As pernas da bruxa ficam sob o manto (intencional).
**Não cumprido:** o `--handover` foi **antecipado** (min 27 de 45, status NOT DONE), porque em WebGL por software cada rodada leva
~35 s e cada captura ~125 s, e você tinha autorizado poucos quadros se fosse lento. Frame de 192×160 (320×320 nunca ficou pronto).
Na rodada anterior (guarda de alabarda) ajustei visor, ombreiras e capa; foi substituída pela trupe, e a pasta `guardiao/` saiu.
A pasta `engine/` não foi commitada; `new-project.mjs --kind character` a recria e `main.js` roda nela (`?anim=1` para a caminhada).

## 5. anatomy — handshake TCP

Arquivos: `anatomy/handshake-tcp.html` (escuro), `anatomy/handshake-tcp-light.html` (claro),
`anatomy/build.mjs` (gerador). Prints: `shots/anatomy-passo1.png`, `shots/anatomy-final.png`.

- Objeto: bancada com duas torres (cliente e servidor), tambor de estado em cada uma, trilho e um carrinho
  que leva o pacote com bandeiras SYN e ACK. Passo 1: SYN (seq=100). Passo 2: SYN+ACK (seq=300, ack=101).
  Passo 3: ACK (seq=101, ack=301). Ao fim os dois tambores marcam ESTABLISHED, as lâmpadas acendem e duas
  hastes saem das torres e se encontram.
- Interação: clique ou setas/Espaço avançam, Home/End pulam, tour automático em loop quando ninguém toca,
  para fora da tela e respeita `prefers-reduced-motion`. O readout vem do mesmo modelo que move as peças.
- Estados e números conferidos com o handshake padrão (RFC 9293): cliente CLOSED→SYN_SENT→ESTABLISHED,
  servidor LISTEN→SYN_RCVD→ESTABLISHED.
- **Não rodei** a auditoria geométrica (`--audit`), a checagem de pontas de linha nem zoom 4× em todas as junções
  que a skill pede; a figura é um "Figure" simples (~45 peças), sem tubos. Antes de usar nas aulas, rodar
  `scripts/lines.mjs` e olhar o celular (390 px).
- Ressalvas: o HTML gerado é autônomo (kit embutido), mas `build.mjs` depende da pasta da skill
  (variável `ANATOMY_SKILL`). Textos da skill saem em inglês por padrão; traduzi no build.
- Ela **não foi integrada às aulas** (não mexi no conteúdo nem em `src/`). Para o módulo 04 seria preciso
  embutir o HTML ou portar para React.

## Build e testes

- `npm run build`: passou (`tsc --noEmit` + `vite build`).
- E2E: **o projeto não tem teste e2e** (sem script no `package.json`, sem Playwright config). Nada a rodar.
  Conferi só a renderização por screenshot (Home e Módulo 04, 1440 px e 390 px).

## Quais valem a pena manter

1. **unslop** — sim. Dá uma auditoria concreta, ordenada e acionável; a regra de escrever a direção antes de editar evita "limpar" e ficar genérico.
2. **dimensional-drawing** — sim, para documentar componentes e achar inconsistências (achou o padding fora da grade e o toque pequeno em minutos).
3. **anatomy** — sim para 1 ou 2 figuras-chave (handshake TCP, talvez DNS ou OSI); é caro em tempo e vira um artefato à parte.
4. **impeccable** — sim, o detector dá números (contraste, faixas laterais, glow) e se aplica em minutos; o fluxo completo (sub-agentes, snapshots) é mais pesado do que o ganho em um app pequeno.
5. **pixelcore** — sim para pixel art decorativa pontual, mas exige GPU: em GL por software é lenta demais; ver ressalvas na seção 4.

---

# Rodada de melhorias (branch `melhorias`)

Base: `main` atualizada. Só a **unslop** foi usada; a crítica da impeccable veio depois, na rodada 3 (seção 2). Não mexi no conteúdo das aulas (`src/content/`) nem em `.github/`.
Prints: `shots/melhorias/antes-*.png` e `depois-*.png` (PC 1440 px e celular 390 px, Home e Módulo 04).

Direção: severo, exato, cerimonial · mundo: armadura e sala do trono (aço, ouro velho, verde-capuz) ·
acento único: ouro; verde só para estado (ok, concluído) · assinatura: losango dourado ◈.

## O que mudou, na ordem da auditoria

1. **Home, ação principal** — o hero ganhou "Começar pelo Módulo 01" (botão ouro) e "Ver os 17 protocolos".
   Hero em duas colunas (texto à esquerda, máscara à direita); citação e aviso legal vão para uma faixa abaixo.
   Removi a sequência de "boot" animada, que empurrava o aviso legal para fora da primeira tela.
2. **Tipografia** — 22 tamanhos de fonte viraram 6 (12, 14, 16, 18, 20, 28 px); nenhum texto abaixo de 12 px.
   Caixa alta com tracking largo saiu de menus, tags, tabelas, títulos de seção e rótulos; títulos de módulo
   em caixa normal (e acentos do título corrigidos: Programação, Segurança, Avançado, Práticos).
   Citação sem itálico.
3. **Brilho e cor** — sem `text-shadow`, `drop-shadow`, halos, raio de luz, scanlines, gradiente no título
   nem rebite radial nos cards. Título em aço sólido. Ouro virou o acento; barra de progresso ouro.
4. **Movimento** — fim do flutuar da máscara, olhos pulsando, status pulsando, brilho na barra, tilt 3D e
   brilho que seguia o mouse nos cards. Hover agora é só troca de borda/fundo (0,2 s). Entrada dos cards
   com 12 px em vez de 28.
5. **Espaçamento** — escala de 4 px; cards de módulo com padding 20 (antes 20/20/18), barra lateral com
   linhas de 36 px e coluna de rótulos alinhada à direita.
6. **Ícones e copy** — emoji (⚡ 🛡️ 🎯 🏆 ✓) trocados por ícone de linha ou ◈. "Do Zero ao Profissional |
   Teoria + Código + Projetos" virou "Do zero ao profissional: teoria, código e projetos".
   "Classificado" virou "17 protocolos". Busca: placeholder curto. Rótulos de nível e títulos de rank em
   caixa normal.
7. **Acessibilidade** — foco visível dourado; check do card com área de toque de 44 px (achado do desenho
   dimensional); no celular o cabeçalho esconde o subtítulo, o badge de nível e o atalho Ctrl K (antes
   estourava a largura); cards com menos padding; blocos de código e `code` inline não alargam mais a página
   (corrigido no módulo 07).
8. **Outras telas** (Módulo, Quiz, Busca, Barra lateral, Pager, Celebração) receberam o mesmo passe via
   `src/styles/refino.css` (camada nova, carregada por último) e pequenos ajustes de TSX.

## Pendente para você decidir

- **"Certificações"** estava como selo no hero e não há certificado emitido no projeto: removi (afirmação
  não verificável). Diga se existe de fato.
- **"15 projetos"** mantido porque o README já cita; confirme o número.
- O tom verde-neon ainda domina bordas e links por herança do `style.css`; uma segunda rodada poderia
  trocar para aço e deixar o verde só nos estados.
- Os textos sem acento **dentro das aulas** (ex.: "Aplicacao", "Funcao") não foram tocados, por regra.

## Conferência

- `npm run build`: passou.
- **Não existe e2e no projeto.** Rodei uma checagem de fumaça com Playwright (não commitada): 18 rotas × 2
  larguras (390 e 1440 px), sem erro de console, sem overflow horizontal, aviso de fã presente no rodapé e
  sem emoji na interface. Passou depois de corrigir o overflow do módulo 07.
