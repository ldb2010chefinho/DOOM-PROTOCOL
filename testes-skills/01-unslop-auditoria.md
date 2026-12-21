# Teste 1 — unslop (auditoria, nenhum código alterado)

Páginas: Home (`/#/`) e Módulo 04 (`/#/modulo/04`). Prints: `shots/home-top.png`, `shots/modulo-top.png`.
Método: SKILL.md lido, `references/signs.md` percorrido, CSS conferido por grep. Modo recomendado pela
skill: **polish** (a tela já tem direção própria; poucos sinais de slop).

## Direção (5 linhas que a skill pede)
- Produto: curso de cibersegurança em 17 módulos para iniciantes lusófonos.
- Caráter: severo, técnico, cerimonial.
- Mundo: sala de comando de um castelo (aço escovado, ouro velho, verde-capuz).
- Momentos: a máscara do Doom no hero e o índice de módulos.
- Assinatura: losango dourado `◈` como marcador (já existe; usar só ele).

## Sinais encontrados
**Emoji / ícones**
1. Home, badges do hero: `⚡ Teoria + Prática` e `🛡️ 15 Projetos` (emoji) misturados com `◈` → um só conjunto de ícones de linha ou só `◈`. (`Home.tsx`)
2. `✓` em texto no card e no botão "Concluído ✓" (`Home.tsx`, `ModuloPage.tsx`) → ícone de linha.

**Tipografia**
3. Rótulos em CAIXA ALTA com tracking largo em quase tudo: kicker do hero, "ÍNDICE DE ACESSO", "NÍVEL DE ACESSO", cabeçalho das tabelas, "MARCAR CONCLUÍDO", links do topo, tags INICIANTE/INTERM. (14 `uppercase` em style.css). Fadiga de leitura; a skill pede sentence case.
4. Títulos de seção e h1 em Orbitron pesado, verde, caixa alta ("MÓDULO 04 — REDES DE COMPUTADORES"): hierarquia por peso/cor, não por tamanho.
5. 22 tamanhos de fonte diferentes (0.6rem a 3.2rem, ex.: 0.62, 0.65, 0.7, 0.72, 0.78, 0.8, 0.82, 0.85, 0.88, 0.9, 0.92, 0.95) → escala de ~6 passos. Vários abaixo de 0.7rem (≈10px), ilegíveis.
6. Citação do hero em itálico (`hero-quote`) → itálico para ênfase é sinal.

**Cor / superfícies**
7. Brilho verde: `text-shadow: 0 0 30px rgba(46,204,64,.3)` no h1, `text-shadow` dourado em `.module-card-num` e no pager, halo radial atrás da máscara, grade luminosa no fundo (`style.css:364`, `doom-theme.css:111,139`). Em tema escuro a profundidade deve vir de degraus de superfície e hairlines.
8. Tudo é verde-neon: títulos, bordas, cabeçalho de tabela, ponto de status, links. Sem hierarquia de acento; o ouro compete com o verde. Escolher 1 acento (ouro, para a identidade de Latvéria) e deixar o verde só como "status OK".
9. Gradiente metálico no texto "DOOM PROTOCOL" (gradient text) → aço sólido (`--doom-steel`).

**Espaçamento / componentes**
10. 16 declarações de padding/margin/gap com valores fora da grade de 4px (5, 7, 9, 11, 13, 14, 15, 18, 22px).
11. Sidebar: tags de nível com larguras diferentes (INICIANTE, INTERM, INTERM+, AVANÇADO) desalinham a coluna direita; checkbox + chevron + rótulo em três colunas apertadas.
12. Cards de módulo: tilt 3D + `translateY(-3px)` + brilho que segue o mouse (`aoMover`): movimento decorativo, "hover que move" (skill pede só mudança de cor/superfície).
13. Badges brilhantes (`.badge`, `.section-tag`) em contornos coloridos; "Classificado" e "Certificações" são rótulos sem informação.

**Cópia**
14. "Do Zero ao Profissional | Teoria + Código + Projetos": barra vertical como separador, tom de slogan genérico.
15. "15 Projetos" e "17 Módulos" no hero são fatos reais do projeto (ok). "Certificações" não é verificável: o README não mostra certificação emitida → perguntar ao dono.
16. Linhas de "boot" (`Conectando...`, `OK`): teatro decorativo que empurra o aviso legal para baixo da dobra.

**Movimento**
17. Loops sem função: `float` na máscara, `pulse` 3s, `shimmer` na barra de progresso, olho pulsante (`doom-eye-pulse`) e cursor piscando. Só o cursor/estado "vivo" se justifica.

**Layout**
18. Home: hero 100% centralizado e empilhado (máscara, kicker, h1, régua, sub, desc, citação, 4 badges, boot, alerta). 5+ elementos entre o título e a primeira ação — **não há botão de ação primário** ("Começar pelo Módulo 01"). É o maior problema da home.
19. Módulo: faixa de metadados do cabeçalho (tag + tempo + botão) em alturas diferentes; cards de conteúdo todos iguais (mesma moldura, ponto dourado no canto) sem variação de ritmo.

**Não é slop (manter)**
Paleta Latvéria (verde-capuz, aço, ouro), a máscara, o losango `◈`, JetBrains Mono para dados, aviso de fã no rodapé.

## Veredito
Slop **leve a moderado**: a direção visual é própria, o excesso está em brilho, caixa alta, tamanhos de fonte e movimento. Prioridade: (18) ação primária no hero, (3/5) tipografia, (7/8/9) tirar brilho e escolher um acento, (12/17) cortar movimento decorativo.
