# 🎰 Sorteador de Números Aleatórios / Random Number Generator

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

---

# 🕹️ Alura Games - Dashboard de Aluguel de Jogos / Board Game Rental Dashboard

<p align="center">
  <a href="#-português">Português</a> • 
  <a href="#-english">English</a>
</p>

---

## 🇧🇷 Português

Este é um projeto prático desenvolvido com o objetivo de fixar conceitos fundamentais de **JavaScript puro (Vanilla JS)** e manipulação do DOM (Document Object Model). A aplicação simula o painel de gerenciamento de uma locadora de jogos de tabuleiro.

### 🚀 Diferenciais & Melhorias Implementadas

A partir da base proposta no curso, o projeto foi estendido e refatorado de forma independente para incluir comportamentos reais de uma aplicação de mercado:

- **Regra de Negócio de Aluguel Único:** Implementação de uma trava lógica no JavaScript que impede o usuário de alugar múltiplos jogos ao mesmo tempo. O sistema valida se já existe um jogo com o status "Devolver" antes de permitir uma nova locação.
- **Aprimoramento de UI/UX (Feedback Visual Coeso):** Ao alugar um jogo, não apenas a imagem e o botão mudam de estado, mas o nome do jogo também recebe uma classe de estilização (`--rented`) para ficar com um aspecto "esmaecido/apagado", deixando a interface muito mais intuitiva.
- **Semântica HTML:** Substituição das tags de link padrão por elementos de botão (`<button>`), melhorando a semântica e a acessibilidade da interface.
- **Refatoração de Código:** Código limpo, legível e focado em boas práticas de manipulação de classes do CSS através do JavaScript (`classList.contains`, `add` e `remove`).

### 🛠️ Tecnologias & Divisão do Projeto

- **HTML5 & CSS3:** Estruturação e design visual estático.
- **JavaScript (ES6):** Lógica de negócios, captura de elementos do DOM e manipulação de eventos dinâmicos.

### 🧠 Conceitos Praticados

- Manipulação de strings utilizando **Template Literals** para buscar IDs dinâmicos (`game-${id}`).
- Uso de condicionais (`if/else`) aninhadas para controle de fluxo de dados.
- Seleção de elementos específicos dentro de escopos limitados (`gameClicado.querySelector`).
- Gerenciamento de estados de interface através da edição e remoção de classes CSS.

---

## 🇺🇸 English

This is a practical project developed to consolidate fundamental concepts of **vanilla JavaScript** and DOM (Document Object Model) manipulation. The application simulates a management dashboard for a board game rental store.

### 🚀 Key Features & Improvements Implemented

Building upon the base code proposed in the course, the project was independently extended and refactored to include real-world application behaviors:

- **Single Rental Business Logic:** Implemented a logical lock in JavaScript that prevents users from renting multiple games at the same time. The system validates whether there is already a game with the "Devolver" (Return) status before allowing a new rental.
- **UI/UX Enhancement (Cohesive Visual Feedback):** When a game is rented, not only do the image and button change their states, but the game title also receives a custom styling class (`--rented`) to appear faded out, making the interface much more intuitive.
- **HTML Semantics:** Replaced the default anchor tags (`<a>`) with native button elements (`<button>`), improving interface semantics and accessibility.
- **Code Refactoring:** Clean, highly readable code focused on best practices for CSS class manipulation via JavaScript (`classList.contains`, `add`, and `remove`).

### 🛠️ Technologies & Project Division

- **HTML5 & CSS3:** Structural foundation and static visual design.
- **JavaScript (ES6):** Business logic, DOM element selection, and dynamic event handling.

### 🧠 Concepts Practiced

- String manipulation using **Template Literals** to target dynamic IDs (`game-${id}`).
- Nested conditional statements (`if/else`) for data flow control.
- Selecting specific elements within a localized scope (`gameClicado.querySelector`).
- Managing interface states by adding and removing CSS classes.

---

## 📝 Créditos & Atribuições / Credits & Attributions

- **Interface & Design (HTML/CSS):** Todo o design visual, estrutura HTML e arquivos CSS originais foram desenvolvidos e fornecidos pela **[Alura](https://www.alura.com.br/)** como material educacional base para este módulo.
- **Lógica de Negócios & Customizações (JavaScript):** Desenvolvido por mim, com foco em aplicar regras de negócio exclusivas, refatorações de código e melhorias personalizadas de UX.
