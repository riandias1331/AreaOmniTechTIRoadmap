/**
 * 1- Typing static
 */
const age12: number = 25; // number
const name1: string = "John Doe"; // string   // name é variável reservada, use 'name1' ou outros
const isActive: boolean = true; // boolean
const hobbies: string[] = ["reading", "gaming", "coding"]; // array of strings
const user: { name: string; age: number; isActive: boolean } = { // object with properties
  name: "John Doe",
  age: 25,
  isActive: true,
};
const user2: { name2: string; age: number; isActive: boolean }[] = [] // array of objects

function sun(a: number, b: number){
    return a + b
}

const sun2 = (age3: string, number3: number) => {
    return `${age3}, ${number3}`
}

function o(a2: string): string | void {
    if (a2 === "ok") {
        return "ok"
    } else {
        return undefined
    }
}


console.log({
    age12,
    name1,
    isActive,
    hobbies,
    user,
    user2,
    sun: sun(1, 2)
})

/**
 * 2- Interfaces and typing personalized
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
}

function calculateDistance(pointA: Coordinate, pointB: Coordinate): number {
    const dx = pointB.x - pointA.y
    const dy = pointB.y - pointA.y

    const result = Math.sqrt(dx * dx + dy * dy)

    return result
}

const pointA: Coordinate = { x: 1, y: 2 }
const pointB: Coordinate = { x: 4, y: 6 }


/**
 * 3- ENums
 */

/**
 * 4- Generics
 */

/**
 * 5- Utility types
 */

