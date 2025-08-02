/**
 * TypeScript Roadmap - Beginner to Advanced
 * This roadmap outlines key topics and concepts to learn TypeScript effectively.
 */

/**
 * 
 *# Como Instalar e Rodar TypeScript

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
 */


// Para iniciar um projeto TypeScript, siga os passos abaixo:

// 1. **Inicialize o projeto com `npm`**:
//     ```bash
//     npm init -y
//     ```

// 2. **Instale o TypeScript**:
//     ```bash
//     npm install typescript --save-dev
//     ```

// 3. **Crie o arquivo de configuração `tsconfig.json`**:
//     ```bash
//     npx tsc --init
//     ```

// {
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
// }




// 4. **Escreva o código TypeScript** no arquivo `src/startTS.ts`. Por exemplo:
//     ```typescript
//     const greet = (name: string): string => {
//          return `Hello, ${name}!`;
//     };

//     console.log(greet("TypeScript"));
//     ```

// 5. **Compile o código TypeScript para JavaScript**:
//     ```bash
//     npx tsc
//     ```

//     Isso gerará um arquivo JavaScript correspondente no diretório configurado no `tsconfig.json`.

// 6. **Execute o arquivo JavaScript gerado**:
//     ```bash
//     node dist/startTS.js
//     ```

// Se precisar de ajuda com o `tsconfig.json`, posso fornecer um exemplo básico.




/**
 * PS E:\user\Documents\RIANMG\AreaTI\Projects_Personal\web\Back\create_API\Api_Rest\API_RESTful_TypesScript_nodejs-express-postgresql\API_Rest_typescript-nodejs-postgresql> 
 * tsc --init         
   
Created a new tsconfig.json with:                                                              
                                                                                            TS 
  target: es2016
  module: commonjs
  strict: true
  esModuleInterop: true
  skipLibCheck: true
  forceConsistentCasingInFileNames: true


You can learn more at https://aka.ms/tsconfig
PS E:\user\Documents\RIANMG\AreaTI\Projects_Personal\web\Back\create_API\Api_Rest\API_RESTful_TypesScript_nodejs-express-postgresql\API_Rest_typescript-nodejs-postgresql>
 npm i @types/express @types/mongodb @types/cors @types/mongoose

added 33 packages, and audited 145 packages in 13s

20 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
PS E:\user\Documents\RIANMG\AreaTI\Projects_Personal\web\Back\create_API\Api_Rest\API_RESTful_TypesScript_nodejs-express-postgresql\API_Rest_typescript-nodejs-postgresql>
npm i typescript ts-node-dev -D
npm warn deprecated inflight@1.0.6: This module is not supported, and leaks memory. Do not use 
it. Check out lru-cache if you want a good and tested way to coalesce async requests by a key value, which is much more comprehensive and powerful.
npm warn deprecated rimraf@2.7.1: Rimraf versions prior to v4 are no longer supported
npm warn deprecated glob@7.2.3: Glob versions prior to v9 are no longer supported

added 40 packages, and audited 185 packages in 8s

25 packages are looking for funding
  run `npm fund` for details

 * 
 * 
 */

// 1. Introduction to TypeScript
// - What is TypeScript?
// - Installing TypeScript (npm install -g typescript)
// - Compiling TypeScript (tsc file.ts)

// 2. Basic Types
let isDone: boolean = false;
let age: number = 25;
let userName: string = "Alice";
let numbers: number[] = [1, 2, 3];
let tuple: [string, number] = ["Bob", 42];
enum Color { Red, Green, Blue }
let color: Color = Color.Green;
let anything: any = "Could be anything";

// 3. Functions
function add(a: number, b: number): number {
    return a + b;
}
function log(message: string): void {
    console.log(message);
}

// 4. Interfaces and Types
interface User {
    id: number;
    name: string;
    isActive?: boolean; // optional property
}
type Point = { x: number; y: number; };

// 5. Classes and Inheritance
class Animal {
    constructor(public name: string) {}
    move(distance: number): void {
        console.log(`${this.name} moved ${distance}m.`);
    }
}
class Dog extends Animal {
    bark(): void {
        console.log("Woof!");
    }
}

// 6. Generics
function identity<T>(arg: T): T {
    return arg;
}
let output = identity<string>("myString");

// 7. Advanced Types
type Union = string | number;
type Literal = "on" | "off";
type Nullable<T> = T | null;

// 8. Modules
// file: math.ts
export function sum(a: number, b: number): number {
    return a + b;
}
// file: app.ts
// import { sum } from './math';

// 9. Utility Types
// Partial, Readonly, Record, Pick, Omit, etc.
type PartialUser = Partial<User>;
type ReadonlyUser = Readonly<User>;

// 10. Type Assertions and Guards
let someValue: any = "hello";
let strLength: number = (someValue as string).length;
function isNumber(x: any): x is number {
    return typeof x === "number";
}

// 11. Decorators (experimental)
function logClass(target: Function) {
    console.log(`Class decorated: ${target.name}`);
}
@logClass
class MyClass {}

// 12. Working with Third-Party Libraries
// - Using DefinitelyTyped (@types)
// - tsconfig.json configuration

// 13. Tooling and Best Practices
// - Linting (ESLint)
// - Formatting (Prettier)
// - Type checking in CI/CD

// 14. Advanced Topics
// - Conditional Types
// - Mapped Types
// - Template Literal Types
// - Type Inference and Compatibility

// 15. Real-World Usage
// - TypeScript with React, Node.js, Express, etc.
// - Migrating from JavaScript to TypeScript

// Keep practicing and building projects!