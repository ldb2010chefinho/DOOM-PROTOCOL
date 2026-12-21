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
| HTML5 | Estrutura da aplicação |
| CSS3 | Interface e animações |
| JavaScript | Interatividade |
| Highlight.js | Destaque de códigos |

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
├── index.html              # hub: hero, índice e módulos ainda não separados
│
├── modulos/
│   └── modulo-01.html      # módulo 01 como página própria (piloto)
│
├── css/
│   ├── style.css           # estrutura visual e animações
│   └── doom-theme.css      # camada do Doctor Doom (máscara, ouro, aço)
│
├── js/
│   ├── modulos-data.js     # lista dos 17 módulos (fonte única)
│   ├── layout.js           # monta header, menu, busca e rodapé em toda página
│   ├── quiz-data.js        # perguntas dos quizzes
│   └── app.js              # navegação, progresso, busca, quiz
│
└── README.md
```

> **Ordem dos `<script>`:** `modulos-data.js` → `layout.js` → `quiz-data.js` → `app.js`.
>
> **Rodando localmente:** a busca entre páginas usa `fetch`, que não funciona
> abrindo o arquivo direto (`file://`). Use um servidor local:
> `python3 -m http.server` e abra `http://localhost:8000`.
>
> **Novo módulo em página própria:** copie `modulos/modulo-01.html`, ajuste
> `data-modulo`, e preencha o campo `pagina` do módulo em `js/modulos-data.js`.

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
