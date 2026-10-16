/**
====================================
          INTRODUÇÃO TYPESCRIPT
====================================
TypeScript é um superset do JavaScript que adiciona tipagem estática
e recursos de orientação a objetos. É muito usado em aplicações 
grandes (ex.: Angular, React, NodeJS).
*/


/**
====================================
 1 - Tipagem Estática (Static Typing)
====================================
*/
const age: number = 25; 
const fullName: string = "John Doe"; 
const isActive: boolean = true; 
const hobbies: string[] = ["reading", "gaming", "coding"]; 

// Objeto tipado
const user: { name: string; age: number; isActive: boolean } = {
  name: "John Doe",
  age: 25,
  isActive: true,
};

// Array de objetos tipados
const users: { name: string; age: number; isActive: boolean }[] = [];
// metdodos array
users.push({ name: "Jane", age: 30, isActive: false });
users.push({ name: "Mark", age: 28, isActive: true });


console.log("Users:", users);


// Funções com tipagem
function sum(a: number, b: number): number {
  return a + b;
}

const sumArrow = (name: string, num: number): string => {
  return `${name}, ${num}`;
};

// Função com retorno múltiplo
function checkStatus(status: string): string | void {
  if (status === "ok") {
    return "ok";
  }
}


/**
====================================
 2 - Interfaces e Tipos Personalizados
====================================
*/
interface User {
  name: string;
  age: number;
  isActive: boolean;
  hobbies: string[];
}

type Coordinate = {
  x: number;
  y: number;
};

// Função usando type
function calculateDistance(pointA: Coordinate, pointB: Coordinate): number {
  const dx = pointB.x - pointA.x;
  const dy = pointB.y - pointA.y;
  return Math.sqrt(dx * dx + dy * dy);
}

const pointA: Coordinate = { x: 1, y: 2 };
const pointB: Coordinate = { x: 4, y: 6 };

console.log("Distância:", calculateDistance(pointA, pointB));


/**
====================================
 3 - Enums
====================================
*/
enum Direction {
  Up,
  Down,
  Left,
  Right
}

const move = Direction.Up;
console.log("Direção escolhida:", move); // 0


/**
====================================
 4 - Generics
====================================
*/
function identity<T>(arg: T): T {
  return arg;
}

console.log(identity<string>("Hello"));
console.log(identity<number>(42));

function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}

const merged = mergeObjects({ name: "Rian" }, { age: 20 });


/**
====================================
 5 - Utility Types
====================================
*/

// Partial<T> = torna todos os campos opcionais
interface Product {
  id: number;
  name: string;
  price: number;
}

const updateProduct: Partial<Product> = {
  price: 150,
};

// Pick<T, K> = seleciona algumas propriedades
type ProductPreview = Pick<Product, "id" | "name">;

// Omit<T, K> = remove algumas propriedades
type ProductWithoutPrice = Omit<Product, "price">;

// Readonly<T> = propriedades imutáveis
const readonlyUser: Readonly<User> = {
  name: "Ana",
  age: 22,
  isActive: true,
  hobbies: ["dance"]
};

// Record<K, T> = cria um objeto com chaves de um tipo e valores de outro
type Roles = "admin" | "user" | "guest";
const permissions: Record<Roles, boolean> = {
  admin: true,
  user: true,
  guest: false,
};




// /**
//  * 1- Typing static
//  */
// const age12: number = 25; // number
// const name1: string = "John Doe"; // string   // name é variável reservada, use 'name1' ou outros
// const isActive: boolean = true; // boolean
// const hobbies: string[] = ["reading", "gaming", "coding"]; // array of strings
// const user: { name: string; age: number; isActive: boolean } = { // object with properties
//   name: "John Doe",
//   age: 25,
//   isActive: true,
// };
// const user2: { name2: string; age: number; isActive: boolean }[] = [] // array of objects

// function sun(a: number, b: number){
//     return a + b
// }

// const sun2 = (age3: string, number3: number) => {
//     return `${age3}, ${number3}`
// }

// function o(a2: string): string | void {
//     if (a2 === "ok") {
//         return "ok"
//     } else {
//         return undefined
//     }
// }


// console.log({
//     age12,
//     name1,
//     isActive,
//     hobbies,
//     user,
//     user2,
//     sun: sun(1, 2)
// })

// /**
//  * 2- Interfaces and typing personalized
//  */
// interface User {
//   name: string;
//   age: number;
//   isActive: boolean;
//   hobbies: string[];
// }

// type Coordinate = {
//   x: number;
//   y: number;
// }

// function calculateDistance(pointA: Coordinate, pointB: Coordinate): number {
//     const dx = pointB.x - pointA.y
//     const dy = pointB.y - pointA.y

//     const result = Math.sqrt(dx * dx + dy * dy)

//     return result
// }

// const pointA: Coordinate = { x: 1, y: 2 }
// const pointB: Coordinate = { x: 4, y: 6 }


// /**
//  * 3- ENums
//  */

// /**
//  * 4- Generics
//  */

// /**
//  * 5- Utility types
//  */

