Jogo da Velha (Tic-Tac-Toe) - React + Vite
Descrição do projeto

Este projeto é uma implementação do clássico Jogo da Velha (Tic-Tac-Toe) utilizando React e Vite.
O objetivo é criar uma aplicação interativa que permita dois jogadores se alternarem jogando, com detecção automática de vencedor e histórico de jogadas.

O projeto explora os principais conceitos do React, como:

Componentes

Props e Estado (useState)

Manipulação de eventos (onClick)

Renderização condicional

Além disso, possui botões de reinício e histórico de jogadas, estilização moderna com CSS e feedback visual quando alguém vence.

Tecnologias utilizadas

React 18

Vite (ferramenta de build moderna)

JavaScript (ES6+)

CSS3

Estrutura do projeto
tic-tac-toe/
│ index.html
│ package.json
│ vite.config.js
└─ src/
   │ main.jsx      # Ponto de entrada do React
   │ App.jsx       # Componente principal do jogo
   │ styles.css    # Estilos do jogo

Instalação e execução
Pré-requisitos

Node.js instalado (download
)

npm (vem junto com Node.js)

Passos

Clone o repositório:

git clone <URL_DO_SEU_REPOSITORIO>
cd tic-tac-toe


Instale as dependências:

npm install


Execute o servidor de desenvolvimento:

npm run dev


Abra o navegador em:

http://localhost:5173

Funcionalidades

Jogo da Velha para dois jogadores

Indicação de vencedor ou empate

Histórico de jogadas, permitindo voltar a qualquer ponto do jogo

Botão para reiniciar o jogo

Destaque visual das casas vencedoras

Principais aprendizados

Durante o desenvolvimento deste projeto, foram aplicados e aprendidos conceitos importantes do React:

Criar componentes reutilizáveis (Square, Board, Game)

Gerenciar estado com hooks (useState)

Passar informações entre componentes com props

Manipular eventos de clique e atualizar a UI dinamicamente

Renderização condicional para exibir mensagens de status