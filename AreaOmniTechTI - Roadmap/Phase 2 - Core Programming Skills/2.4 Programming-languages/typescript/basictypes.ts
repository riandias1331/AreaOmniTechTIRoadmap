// Basic Types in TypeScript

//
const name1: string = "Rian";
let age1: number = 2;


// Boolean
let isDone: boolean = false;

// Number
let decimal: number = 6;
let hex: number = 0xf00d;
let binary: number = 0b1010;
let octal: number = 0o744;

// String
let color: string = "blue";
let fullName: string = `John Doe`;
let age: number = 30;
let sentence: string = `Hello, my name is ${fullName}. I'll be ${age + 1} years old next month.`;

// Array
let list: number[] = [1, 2, 3];
let anotherList: Array<number> = [4, 5, 6];

// Tuple
let tuple: [string, number];
tuple = ["hello", 10]; // OK

// Enum
enum Color {
    Red,
    Green,
    Blue,
}
let c: Color = Color.Green;

// Unknown
let notSure: unknown = 4;
notSure = "maybe a string instead";
notSure = false; // OK

// Any
let looselyTyped: any = 4;
looselyTyped = "now it's a string";

//functions
function add(x: number, y: number): number {    
    return x + y;
}
function greet(name: string): string {
    return `Hello, ${name}!`;
}
const function2 = (x: number, y: number): number => {
    return x + y;
}
const function3 = (name: string): string => {
    return `Hello, ${name}!`;
}

// Void
function warnUser(): void {
    console.log("This is a warning message");
}

// Null and Undefined
let u: undefined = undefined;
let n: null = null;

// Never
function error(message: string): never {
    throw new Error(message);
}

// Object
let obj: object = { key: "value" };
let pessoa: object = { name: "John", age: 30 };
let pessoa2: { name: string; age: number } = { name: "John", age: 30 };
let pessoa3: { name: string; age: number } = { name: "John", age: 30 };


let pessoas: { name: string; age: number, adulto?: boolean} = {
    name: "Rian",
    age: 20,
    adulto: true
}
console.log(pessoas.name); // Rian


// Type Assertions
let someValue: unknown = "this is a string";
let strLength: number = (someValue as string).length;