# Introdução ao ReactJS

ReactJS é uma biblioteca JavaScript para a construção de interfaces de usuário. Criada pelo Facebook, ela é amplamente utilizada para criar aplicações web rápidas e interativas.

## Como Iniciar

1. **Instalação do Node.js**: Certifique-se de que o Node.js está instalado em sua máquina.
2. **Criar um Projeto React**:
    ```bash
    npx create-react-app nome-do-projeto
    cd nome-do-projeto
    npm start
    ```
    O comando `npm start` inicia o servidor de desenvolvimento.

## Componentes

Os componentes são blocos reutilizáveis que compõem a interface. Existem dois tipos principais:
- **Componentes Funcionais**:
  ```jsx
  function MeuComponente() {
     return <h1>Olá, React!</h1>;
  }
  ```
- **Componentes de Classe**:
  ```jsx
  class MeuComponente extends React.Component {
     render() {
        return <h1>Olá, React!</h1>;
     }
  }
  ```

## Principais Arquivos

1. **`src/index.js`**: Ponto de entrada da aplicação. Renderiza o componente principal (`App`) no DOM.
2. **`src/App.js`**: Componente principal da aplicação. Geralmente contém a estrutura inicial.

## Arquivos Padrões

- **`public/index.html`**: Arquivo HTML principal onde o React é montado.
- **`src/index.css`**: Estilos globais da aplicação.
- **`package.json`**: Contém as dependências e scripts do projeto.

## Conceitos Importantes

- **JSX**: Sintaxe que permite escrever HTML dentro do JavaScript.
- **Props**: Propriedades passadas para os componentes.
- **State**: Estado interno dos componentes que pode ser alterado.
- **Hooks**: Funções como `useState` e `useEffect` que permitem usar recursos do React em componentes funcionais.

## Recursos Adicionais

- [Documentação Oficial do React](https://reactjs.org/)
- [Create React App](https://create-react-app.dev/)

Comece a explorar o ReactJS e crie aplicações incríveis!