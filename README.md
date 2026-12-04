# MVP — Catálogo de Livros

Projeto desenvolvido como atividade prática da disciplina, com o objetivo de trabalhar a criação de componentes reutilizáveis e a manipulação de elementos HTML utilizando JavaScript.

## Demonstração do projeto

<img width="1005" height="902" alt="Captura de tela 2026-12-04 172929" src="https://github.com/user-attachments/assets/fde41c49-892f-468c-8ee1-b22475ad747e" />


## 1. Objetivo

Desenvolver um catálogo de produtos utilizando HTML, CSS e JavaScript, aplicando conceitos de engenharia de componentes, reutilização de código e separação de responsabilidades.

Para o projeto, escolhi criar uma livraria virtual chamada BOOKS & CO., na qual os produtos são livros.

## 2. Desenvolvimento

O catálogo foi construído utilizando três arquivos principais:

- **index.html:** estrutura da página e organização das seções.
- **style.css:** estilização, identidade visual e organização dos cards.
- **script.js:** armazenamento dos dados e criação dinâmica dos cards.

Os livros são armazenados em um array de objetos, contendo nome, autor, preço e caminho da imagem de cada produto.

## 3. Funcionalidades

- Exibição dinâmica dos livros em cards.
- Apresentação das capas, títulos, autores e preços.
- Formatação dos valores em reais.
- Botão para visualizar os detalhes de cada livro.
- Organização dos cards utilizando CSS Grid.

## 4. Conceitos aplicados

**Array de objetos:** utilizado para armazenar as informações dos livros.

**Função `criarCard()`:** responsável por criar os cards a partir dos dados recebidos, permitindo reutilizar a mesma estrutura para diferentes livros.

**Função `mostrarProdutos()`:** percorre o array com `forEach()` e adiciona os cards à página.

**Manipulação do DOM:** utilizada para criar, organizar e inserir elementos HTML dinamicamente.

**Separação de responsabilidades:** HTML, CSS e JavaScript foram organizados em arquivos diferentes.

## 5. Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript

## 6. Considerações finais

A atividade permitiu colocar em prática conceitos importantes do desenvolvimento Front-End, principalmente a criação de estruturas reutilizáveis e a manipulação do DOM.

Durante o desenvolvimento, também trabalhei a organização dos arquivos, a estilização da interface e a integração entre HTML, CSS e JavaScript.

---
