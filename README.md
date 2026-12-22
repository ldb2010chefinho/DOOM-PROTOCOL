# 🛡️ DOOM PROTOCOL

<p align="center">


</p>

<h3 align="center">
Instituto de Treinamento Latveriano de Cibersegurança
</h3>

<p align="center">

🚀 Teoria • Programação • Segurança • Projetos

</p>

<p align="center">

🌐 Projeto online:
<br>

<a href="https://ldb2010chefinho.github.io/DOOM-PROTOCOL/">
https://ldb2010chefinho.github.io/DOOM-PROTOCOL/
</a>

</p>

---

# 🏰 Sobre o Projeto

O **DOOM PROTOCOL** é o **Instituto de Treinamento Latveriano**: uma plataforma educacional de **Cibersegurança** inspirada no reino de **Latvéria** e no **Doutor Destino** (Doctor Doom). O aluno começa como **Súdito** e sobe de título ao concluir os módulos, até **Mestre de Latvéria**.

> Projeto de fã com fins educacionais. Latvéria e Doctor Doom pertencem à Marvel; não há afiliação.

O objetivo do projeto é criar uma trilha completa de estudos, levando o usuário desde os conceitos fundamentais da computação até conhecimentos avançados da área de Segurança da Informação.

Cada módulo representa um **Protocolo de Treinamento**, onde o estudante evolui através de conteúdos teóricos, exemplos de código e conceitos aplicados ao mundo real.

---

# 🎯 Objetivo

O projeto foi criado para auxiliar estudantes e iniciantes que desejam desenvolver conhecimentos em:

- Cibersegurança;
- Segurança da Informação;
- Redes de Computadores;
- Programação;
- Sistemas Operacionais;
- Criptografia;
- Segurança Web;
- Ethical Hacking;
- Defesa de Sistemas.

O foco principal é proporcionar um ambiente de aprendizado organizado, visual e acessível.

---

# ⚔️ Protocolos de Treinamento

## Protocolo 01 — Fundamentos da Cibersegurança

Introdução aos conceitos essenciais:

- Segurança da Informação;
- Tríade CIA;
- Ameaças digitais;
- Malware;
- Engenharia Social.

---

## Protocolo 02 — Hardware e Arquitetura

Conteúdos:

- Componentes de computadores;
- Processadores;
- Memória;
- Armazenamento;
- Funcionamento dos sistemas.

---

## Protocolo 03 — Sistemas Operacionais

Estudos sobre:

- Windows;
- Linux;
- Terminal;
- Gerenciamento de arquivos;
- Permissões.

---

## Protocolo 04 — Redes de Computadores

Conteúdos:

- Modelo OSI;
- TCP/IP;
- DNS;
- DHCP;
- IP;
- Portas;
- Protocolos de comunicação.

---

## Protocolo 05 — Programação para Segurança

Linguagens utilizadas:

- Python;
- JavaScript;
- SQL;
- Bash;
- PowerShell.

Aplicações:

- Automação;
- Análise de dados;
- Scripts de segurança.

---

## Protocolos Avançados

Incluem:

- Segurança Web;
- Ethical Hacking;
- Pentest;
- Criptografia;
- Cloud Security;
- Blue Team;
- Red Team;
- Projetos profissionais.

---

# 💻 Tecnologias Utilizadas

## Front-end

| Tecnologia | Utilização |
|-|-|
| React 19 | Interface em componentes |
| TypeScript | Tipos para dados e componentes |
| Vite | Servidor de desenvolvimento e build |
| React Router (HashRouter) | Páginas por módulo (`/#/modulo/03`) |
| Highlight.js | Destaque de códigos (só as linguagens usadas) |
| HTML5 + CSS3 | Estrutura e tema visual |

---

# ✨ Funcionalidades

- Interface temática baseada no universo do Doutor Destino;
- Design responsivo;
- Organização por módulos;
- Sistema de progresso (salvo no navegador);
- Quiz de checkpoint por módulo;
- Conteúdos separados por níveis;
- Exemplos de código;
- Navegação dinâmica;
- Experiência visual futurista.

---

# 🧠 Metodologia de Aprendizado

O treinamento segue uma evolução progressiva:

```text
INICIANTE

    ↓

Fundamentos

    ↓

Programação

    ↓

Redes

    ↓

Sistemas Operacionais

    ↓

Segurança

    ↓

Pentest

    ↓

Defesa

    ↓

Projetos

    ↓

OPERADOR DE CIBERSEGURANÇA
```

---

# 🤖 Inteligência Artificial no Desenvolvimento

O DOOM PROTOCOL foi desenvolvido utilizando **Inteligência Artificial como ferramenta de apoio** durante o processo de criação.

A IA auxiliou em:

- Organização dos conteúdos;
- Estruturação do projeto;
- Desenvolvimento da interface;
- Revisão e melhoria dos textos;
- Apoio na criação de exemplos.

Entretanto, todo o desenvolvimento foi realizado com análise, adaptação e decisões humanas, utilizando a IA como uma ferramenta para potencializar o projeto.

---

# 📚 Finalidade Educacional

⚠️ **Aviso de Segurança**

Este projeto foi criado exclusivamente para estudos e aprendizado.

Os conhecimentos apresentados devem ser utilizados somente em:

- Ambientes próprios;
- Laboratórios de testes;
- Máquinas virtuais;
- Plataformas educacionais;
- Sistemas autorizados.

O DOOM PROTOCOL não incentiva invasões, ataques ou qualquer atividade ilegal.

A Cibersegurança deve sempre ser praticada seguindo princípios éticos e responsáveis.

---

# 🚀 Futuras Implementações

Planejamento para futuras versões:

- Sistema de login;
- Banco de dados de progresso;
- Certificados;
- Laboratórios interativos;
- Desafios práticos;
- Simulações de segurança;
- Área de projetos.

---

# 📂 Estrutura do Projeto

```text
DOOM-PROTOCOL
│
├── index.html                  # entrada do Vite (só um <div id="root">)
├── package.json  vite.config.ts  tsconfig.json
│
├── .github/workflows/deploy.yml  # build + publicação no GitHub Pages
│
└── src/
    ├── main.tsx  App.tsx       # ponto de entrada e rotas
    ├── data/
    │   ├── modulos.ts          # lista dos 24 módulos (fonte única)
    │   └── quiz.ts             # perguntas dos quizzes (tipadas)
    ├── content/                # conteúdo de cada módulo (modNN.html) + resumo.html
    ├── components/             # Layout, Header, Sidebar, Busca, Quiz, ConteudoHtml...
    ├── pages/                  # Home e ModuloPage
    ├── hooks/useProgresso.tsx  # progresso, quiz e título (salvos no localStorage)
    ├── lib/                    # ranks, busca, highlight, animações
    ├── assets/mascara.html     # a máscara do Doom (SVG)
    └── styles/                 # style.css + doom-theme.css
```

## ▶️ Como rodar

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:5173/DOOM-PROTOCOL/
npm run build      # confere os tipos e gera a pasta dist/
npm run preview    # serve o build para testar
```

## 🚀 Publicação (GitHub Pages)

O site é compilado pelo workflow `.github/workflows/deploy.yml` a cada push na `main`.
**Uma vez só**, no GitHub: *Settings → Pages → Build and deployment → Source: **GitHub Actions***.

## ➕ Como adicionar conteúdo

- **Texto de um módulo:** edite `src/content/modNN.html` (HTML dos cards).
- **Perguntas do quiz:** adicione objetos em `src/data/quiz.ts`.
- **Novo módulo:** acrescente uma entrada em `src/data/modulos.ts`, o arquivo `src/content/modNN.html` e as perguntas.
- **Nova linguagem de código:** registre em `src/lib/highlight.ts`.

---

# 📜 Licença

Projeto desenvolvido exclusivamente para fins educacionais.

Permitido para:

- Estudos pessoais;
- Projetos acadêmicos;
- Aprendizado de programação;
- Desenvolvimento profissional.

---

<div align="center">

# 🛡️ DOOM PROTOCOL

### Cibersegurança • Programação • Conhecimento

> "Conhecimento sem ética é apenas poder sem propósito."

Desenvolvido para estudos utilizando Inteligência Artificial como ferramenta de apoio.

</div>

## Arte em pixel

O Doom, a bandeira, os guardiões, o logo e o favicon são desenhados por `scripts/pixel-art.py` (Python + Pillow) e salvos em `src/assets/pixel/`. Para mudar a arte, edite o script e rode `python3 scripts/pixel-art.py`.

## Usar como app

Abra o site publicado e escolha **Instalar app** (Chrome e Edge, no PC ou Android) ou **Compartilhar → Adicionar à Tela de Início** (iPhone).

## Publicar na Vercel

Em vercel.com, **Add New → Project**, importe este repositório e clique em **Deploy**. A Vercel reconhece o Vite sozinha.

## Conta (login com Google)

A conta é opcional. O `localStorage` continua sendo a base; quem entra tem o progresso combinado com o Firestore.

- `src/config/firebase.ts`: dados públicos do projeto. Com `null`, a página Conta não aparece.
- `src/lib/mesclar.ts`: junta dois aparelhos comparando com o último estado em comum.
- `src/lib/nuvem.ts` e `sdk.ts`: quando sincronizar, e a conversa com o Firebase (baixado só por quem usa).
- `firestore.rules`: cada pessoa só alcança o próprio documento. Mudou aqui? Publique também no console do Firebase.

Testes, com o emulador (Java 21 e `firebase-tools` 14), sem tocar no projeto real:

```bash
node --experimental-strip-types e2e/mesclar.mjs
VITE_EMULADOR=1 npx vite build --outDir dist-emu
npx vite preview --outDir dist-emu --port 4323
firebase emulators:exec --project demo-doom --only auth,firestore "node e2e/conta.cjs"
```
