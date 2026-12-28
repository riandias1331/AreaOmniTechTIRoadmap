/**
 * Comparators and Equality in JavaScript
 */

// Equality Operators
console.log(5 == '5');    // true (loose equality, type coercion)
console.log(5 === '5');   // false (strict equality, no type coercion)
console.log(null == undefined); // true
console.log(null === undefined); // false

// Inequality Operators
console.log(10 != '10');  // false
console.log(10 !== '10'); // true

// Greater/Less Than Comparators
console.log(7 > 3);       // true
console.log(2 < 5);       // true
console.log(5 >= 5);      // true
console.log(4 <= 3);      // false

// Comparing Strings (lexicographical order)
console.log('apple' > 'banana'); // false
console.log('cat' < 'dog');      // true

// Comparing Objects (reference equality)
const obj1 = { a: 1 };
const obj2 = { a: 1 };
console.log(obj1 == obj2);   // false
console.log(obj1 === obj2);  // false
const obj3 = obj1;
console.log(obj1 === obj3);  // true

// Comparing Arrays
console.log([1,2] == [1,2]);    // false
console.log([1,2] == [1,2]);   // false

// NaN comparisons
console.log(NaN == NaN);    // false
console.log(NaN === NaN);   // false
console.log(Number.isNaN(NaN)); // true

// Custom Comparator Function Example
function compareNumbers(a, b) {
    if (a > b) return 1;
    if (a < b) return -1;
    return 0;
}
console.log(compareNumbers(3, 5)); // -1
console.log(compareNumbers(5, 3)); // 1
console.log(compareNumbers(4, 4)); // 0

// Combining Comparators
const a = 10;
const b = 20;
const c = 15;

console.log(a < b && b > c); // true
console.log(a < b || b < c); // true
console.log(!(a === c));     // true

let walkPlayer = true
let RunPlayer = true
let aimPlayer = true

if (walkPlayer == true && RunPlayer == false) {
    aimPlayer = false
    console.log('Player is walking and running');
}