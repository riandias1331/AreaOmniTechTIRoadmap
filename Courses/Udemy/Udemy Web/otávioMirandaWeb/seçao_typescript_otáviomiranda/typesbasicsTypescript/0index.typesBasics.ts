// Tipos básicos no TypeScript

// Tipos primitivos
const nome: string = "Otávio"; // String
let idade: number = 30; // Number
// let error: string = 30; // Number (não é necessário declarar, pois o TypeScript já entende que é um número)
let altura: number = 1.75; // Number (pode ser inteiro ou decimal)
let adulto: boolean = true; // Boolean
let simbolo: symbol = Symbol("qualquer-symbol"); // Symbol
// let big: bigint = 10n; // BigInt (não suportado em todos os navegadores)
// let nulo: null = null; // Null (não é necessário declarar, pois o TypeScript já entende que é nulo)

// Arrays
let arrayNumbers: number[] = [1, 2, 3, 4, 5];
let arrayStrings: string[] = ["a", "b", "c"];
console.log("Array: ", arrayNumbers); // [ 1, 2, 3, 4, 5 ]

// Objects
let person: { name: string; age: number; adult?: boolean } = {
    name: "John",
    age: 25,
};

const personTwo: {
    name: string;
    age: number;
} = {
    name: "Jane",
    age: 28,
};

const person3 = {
    name: "Rian",
    age: 30,

    exibirNome() {
        console.log(this.name);
    }
};

const object1 = {  
    name: "Otávio",
    age: 30,
};
object1.name = "Rian"; // Pode alterar a propriedade name
object1.age = 20; // Pode alterar a propriedade age
console.log("Object: ", object1); // { name: 'Rian', age: 20 }

// Funções
function sum(x: number, y: number): number {
    return x + y;
}
console.log(sum(2, 3)); // 5

const sum2: (x: number, y: number) => number  = (x, y) => x + y;
const sum3 = (x: number, y: number): number => x + y;
const sum4 = (x: number, y: number) => x + y;

console.log(sum2(2, 7)); 
console.log(sum3(4, 3)); 
console.log(sum4(6, 3)); 

const result = sum(2, 3);
console.log(result);

// Tipo any (evitar usar)
let anything: any = "Qualquercoisa";
anything = 42;
anything = true;

console.log(anything);

// void (sem retorno)
function logger(): void {
    console.log("Logger...");
}