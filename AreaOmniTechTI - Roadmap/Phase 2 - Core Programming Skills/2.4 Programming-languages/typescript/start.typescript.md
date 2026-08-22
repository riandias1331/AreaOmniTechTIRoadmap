# Como Instalar e Rodar TypeScript

## Instalação do TypeScript

1. Certifique-se de ter o Node.js instalado em sua máquina. Você pode baixá-lo em [nodejs.org](https://nodejs.org).
2. Abra o terminal e execute o seguinte comando para instalar o TypeScript globalmente:
    ```bash
    npm install -g typescript
    ```
3. Verifique se a instalação foi bem-sucedida:
    ```bash
    tsc --version
    ```

## Rodando TypeScript

1. Crie um arquivo TypeScript com a extensão `.ts`, por exemplo, `app.ts`.
2. Compile o arquivo TypeScript para JavaScript usando o comando:
    ```bash
    tsc app.ts
    ```
    Isso gerará um arquivo `app.js` no mesmo diretório.
3. Execute o arquivo JavaScript gerado com o Node.js:
    ```bash
    node app.js
    ```

## Inicializando um Projeto TypeScript

1. Para criar um arquivo de configuração `tsconfig.json`, execute:
    ```bash
    tsc --init
    ```
2. Agora você pode compilar todos os arquivos `.ts` no projeto com:
    ```bash
    tsc
    ```

Pronto! Agora você pode começar a usar TypeScript em seus projetos.

## Executando TypeScript Diretamente


<!-- // {
//   "compilerOptions": {
//     "target": "ES6",
//     "module": "CommonJS",
//     "outDir": "./dist",
//     "rootDir": "./src",
//     "strict": true,
//     "esModuleInterop": true,
//     "skipLibCheck": true,
//     "forceConsistentCasingInFileNames": true,
//     "moduleResolution": "node",
//     "types": ["node", "express"],
//     "typeRoots": ["./node_modules/@types", "./src/types"]
//   },
//   "include": ["src/**/*"],
//   "exclude": ["node_modules"]
// } -->

1. Antes de usar o `ts-node`, você pode optar por compilar o arquivo TypeScript manualmente com o comando:
    ```bash
    tsc index.ts
    ```
    Isso gerará um arquivo `index.js` no mesmo diretório.

2. Em seguida, execute o arquivo JavaScript gerado com o Node.js:
    ```bash
    node index.js
    ```

Embora o uso do `ts-node` elimine a necessidade de compilar manualmente, compilar com `tsc` pode ser útil para verificar o código gerado ou para produção, onde o JavaScript compilado é necessário.

##

1. Você pode executar arquivos TypeScript diretamente sem compilá-los manualmente usando o `ts-node`. Primeiro, instale o `ts-node` globalmente ou como dependência de desenvolvimento:
    ```bash
    npm install -g ts-node
    ```
    Ou, para instalar localmente no projeto:
    ```bash
    npm install --save-dev ts-node
    ```

2. Execute o arquivo TypeScript diretamente com o comando:
    ```bash
    ts-node index.ts
    ```

3. Alternativamente, você pode usar o `npx` para executar o `ts-node` sem instalá-lo globalmente:
    ```bash
    npx ts-node index.ts
    ```

Isso é útil para desenvolvimento rápido e testes sem precisar compilar os arquivos manualmente.

