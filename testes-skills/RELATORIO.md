# Relatório do teste de skills — DOOM PROTOCOL

Data: 2026-12-21 · Branch: `teste-skills` (a `main` não foi alterada)

## Resultado: nenhuma das 5 skills foi testada

As cinco skills **não estão instaladas** nesta sessão (ambiente de nuvem do Claude Code).
Tentei invocar cada uma pelo nome e procurei seus `SKILL.md` em `/root/.claude/skills` e
`/root/.claude/plugins`:

| Skill | Invocação | Arquivo SKILL.md encontrado |
|---|---|---|
| unslop | `Unknown skill: unslop` | não |
| impeccable | `Unknown skill: impeccable` | não |
| dimensional-drawing | `Unknown skill: dimensional-drawing` | não |
| pixelcore | `Unknown skill: pixelcore` | não |
| anatomy | `Unknown skill: anatomy` | não |

Como não existe `SKILL.md`, não havia o que ler nem validar (regra de segurança de
acesso a chaves, envio de dados e exclusão de arquivos: nada a avaliar).

## O que NÃO fiz, de propósito

- Não simulei as skills por conta própria. Um "teste" feito sem a skill avaliaria a mim,
  não a skill, e o relatório ficaria enganoso.
- Por isso não há prints de antes/depois, nem arquivos em `testes-skills/` para os
  testes 3, 4 e 5, e nenhum código do app foi alterado (testes 1 e 2 não rodaram).

## Provável causa

As skills foram instaladas na sua máquina (ou em outra conta/projeto), e esta sessão roda
num container novo que só enxerga skills da conta sincronizada e do repositório.
Este repositório não tem pasta `.claude/skills`.

## Para destravar

1. Commitar as skills em `.claude/skills/<nome>/SKILL.md` neste repositório, ou
   instalá-las como plugin/skill da conta para que apareçam na nuvem; ou
2. Rodar o teste numa sessão local, onde elas estão instaladas.

Depois disso, o plano está pronto: unslop e impeccable nas páginas Home e Módulo,
dimensional-drawing no card de módulo, pixelcore com um guardião original de castelo e
anatomy com o handshake TCP, tudo em `testes-skills/`.
