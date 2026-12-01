# ♥ Operation: True Love — Landing Page

Projeto acadêmico desenvolvido para a disciplina de **Interface Web**, inspirado no webtoon **Operation: True Love** (*작전명 순정*). O objetivo principal do trabalho foi estruturar e estilizar uma aplicação web completa utilizando **exclusivamente tags semânticas do HTML5 — sem o uso de `<div>`**, aliada a um layout responsivo e interatividade em JavaScript puro.

🔗 **Acesse o projeto online:** [truelove-omega.vercel.app](https://truelove-omega.vercel.app/)

---

## 🎯 Foco do Projeto: HTML5 Semântico (Zero `<div>`)

Como requisito central da atividade acadêmica, toda a arquitetura das páginas foi construída substituindo contêineres genéricos (`<div>`) por elementos com significado semântico claro para navegadores e leitores de tela:

- **`<header>` e `<nav>`:** Cabeçalho fixo, títulos de seção, barras de navegação e filtros de personagens.
- **`<main>`:** Delimitação do conteúdo principal único de cada página.
- **`<section>`:** Agrupamentos temáticos de conteúdo (Hero, Onde Ler e Grade de Personagens).
- **`<article>`:** Blocos independentes de informação (sinopse, ficha de cada personagem e cards de leitura).
- **`<figure>` e `<figcaption>`:** Exibição das imagens da capa e dos personagens com suas respectivas classificações (*Main* e *Supporting*).
- **`<dialog>`:** Janela modal nativa do HTML5 para visualização detalhada das fichas dos personagens.
- **`<footer>`:** Rodapé institucional com créditos e link para o GitHub.

---

## ✨ Funcionalidades

- **Página Inicial (`index.html`):** Apresentação da obra, sinopse completa, informações sobre a autora (*Nimni*) e link direto para leitura oficial na plataforma *Webtoons*.
- **Galeria de Personagens (`personagens.html`):** Cards interativos com efeito `:hover`, filtro dinâmico por papel na trama (*Todos*, *Main* e *Supporting*) e modal nativo (`<dialog>`) com ficha técnica completa (Hangul, data de nascimento, idade, gênero, altura e descrição).
- **Design Responsivo:** Adaptação fluida para desktop, tablets e smartphones, incluindo menu de navegação mobile.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico** (100% livre de `<div>`)
- **CSS3** (Custom Properties, Flexbox, CSS Grid, transições `:hover` e Media Queries)
- **JavaScript (Vanilla)** para manipulação do DOM, menu mobile, filtragem de cards e controle do `<dialog>`

---

## 📂 Estrutura de Arquivos

    truelove/
    ├── assets/             # Imagens da capa, personagens e ícone do GitHub
    ├── index.html          # Página inicial (Sinopse e Onde Ler)
    ├── personagens.html    # Galeria e fichas dos personagens
    ├── style.css           # Estilização global e responsividade
    ├── script.js           # Interatividade (menu, filtros e modal)
    └── README.md           # Documentação do projeto

---

## 🚀 Como Executar Localmente

1. Clone este repositório:

    git clone https://github.com/bialboo/truelove.git

2. Acesse a pasta do projeto:

    cd truelove

3. Abra o arquivo `index.html` diretamente no navegador ou utilize a extensão **Live Server** no VS Code.

---

## 👩‍💻 Autoria

Desenvolvido por **Beatriz Guollo** ([github.com/bialboo](https://github.com/bialboo)) como projeto acadêmico de Interface Web. Todos os direitos sobre a obra e ilustrações originais pertencem aos autores de *Operation: True Love*.
