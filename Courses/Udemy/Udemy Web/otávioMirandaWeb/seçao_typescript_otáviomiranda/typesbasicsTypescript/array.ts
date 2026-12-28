let arrayNumbers2: Array<number> = [1, 2, 3, 4, 5];
let arrayStrings2: Array<string> = ["one", "two", "three"];
let arrayBooleans: Array<boolean> = [true, false, true];
let arrayMixed: Array<any> = [1, "two", true, { name: "John" }];
let arrayOfArrays: Array<Array<number>> = [[1, 2], [3, 4], [5, 6]];

//

let arrayNumbers3: number[] = [1, 2, 3, 4, 5];
let arrayStrings3: string[] = ["one", "two", "three"];
let arrayBooleans2: boolean[] = [true, false, true];

//


function multiplicaargs (...args: Array<number>) : number{
    return args.reduce((ac, valor) => ac * valor, 1);
}

export function multiplicaargs2 (...args: Array<number>) : number{
    return args.reduce((ac, valor) => ac * valor, 1);
}


function conactenaStrings(...args: Array<string>) : string{
    return args.reduce((ac, valor) => ac + valor, "");
}


console.log(conactenaStrings("one", "two", "three")); // onetwothree
console.log(multiplicaargs(1, 2, 3, 4, 5)); // 120

// Working with array methods in TypeScript

// Using map to transform an array
const numbers = [1, 2, 3, 4, 5];
const squaredNumbers = numbers.map((num) => num * num);
console.log(squaredNumbers); // [1, 4, 9, 16, 25]

// Using filter to filter elements
const evenNumbers = numbers.filter((num) => num % 2 === 0);
console.log(evenNumbers); // [2, 4]

// Using reduce to sum elements
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum); // 15

// Using forEach to iterate over elements
numbers.forEach((num) => console.log(num)); // Logs 1, 2, 3, 4, 5

// Using find to locate an element
const found = numbers.find((num) => num > 3);
console.log(found); // 4

// Using some to check if any element matches a condition
const hasNegative = numbers.some((num) => num < 0);
console.log(hasNegative); // false

// Using every to check if all elements match a condition
const allPositive = numbers.every((num) => num > 0);
console.log(allPositive); // true

// Using concat to merge arrays
const moreNumbers = [6, 7, 8];
const combined = numbers.concat(moreNumbers);
console.log(combined); // [1, 2, 3, 4, 5, 6, 7, 8]

// Using slice to extract a portion of an array
const sliced = numbers.slice(1, 4);
console.log(sliced); // [2, 3, 4]

// Using splice to modify an array
const spliced = [...numbers]; // Copy to avoid mutation
spliced.splice(2, 1, 99); // Remove 1 element at index 2 and add 99
console.log(spliced); // [1, 2, 99, 4, 5]

// Using sort to sort an array
const unsorted = [3, 1, 4, 1, 5, 9];
const sorted = [...unsorted].sort((a, b) => a - b);
console.log(sorted); // [1, 1, 3, 4, 5, 9]

// Using reverse to reverse an array
const reversed = [...numbers].reverse();
console.log(reversed); // [5, 4, 3, 2, 1]