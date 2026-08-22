/**
 * TypeScript Roadmap - Beginner to Advanced
 * This roadmap outlines key topics and concepts to learn TypeScript effectively.
 */

// 1. Introduction to TypeScript
// - What is TypeScript?
// - Installing TypeScript (npm install -g typescript)
// - Compiling TypeScript (tsc file.ts)


// 1. Você pode executar arquivos TypeScript diretamente sem compilá-los manualmente usando o `ts-node`. Primeiro, instale o `ts-node` globalmente ou como dependência de desenvolvimento:
//     ```bash
//     npm install -g ts-node
//     ```
//     Ou, para instalar localmente no projeto:
//     ```bash
//     npm install --save-dev ts-node
//     ```

// 2. Execute o arquivo TypeScript diretamente com o comando:
//     ```bash
//     ts-node index.ts
//     ```

// 3. Alternativamente, você pode usar o `npx` para executar o `ts-node` sem instalá-lo globalmente:
//     ```bash
//     npx ts-node index.ts
//     ```

// Isso é útil para desenvolvimento rápido e testes sem precisar compilar os arquivos manualmente.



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