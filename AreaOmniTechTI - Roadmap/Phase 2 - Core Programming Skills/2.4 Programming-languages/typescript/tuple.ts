// udemy web Ts
const dadosCliente: [number, string] = [1, 'Reinaldo'];
const dadosCliente2: [number, string] = [1, ''];
const dadosCliente3: [number, string, string] = [1, 'Rian', 'Dias'];
const dadosCliente4: [number, string, string?] = [1, 'Ilza', 'Dias'];

console.log(dadosCliente[0]); // 1
console.log(dadosCliente[1]); // Reinaldo

dadosCliente2[0] = 2;
dadosCliente2[1] = 'Ian';
console.log(dadosCliente2); 

console.log(dadosCliente3)



// Example of using tuples in TypeScript

// Defining a tuple
let user: [number, string, boolean];

// Initializing the tuple
user = [1, "John Doe", true];

// Accessing tuple elements
console.log(user[0]); // Output: 1
console.log(user[1]); // Output: John Doe
console.log(user[2]); // Output: true

// Updating tuple elements
user[1] = "Jane Doe";
console.log(user); // Output: [1, "Jane Doe", true]

// Using tuples with functions
function displayUserInfo(userInfo: [number, string, boolean]): void {
    console.log(`ID: ${userInfo[0]}, Name: ${userInfo[1]}, Active: ${userInfo[2]}`);
}

displayUserInfo(user); // Output: ID: 1, Name: Jane Doe, Active: true

// Tuple with optional and rest elements
let flexibleTuple: [string, number?, ...boolean[]];
flexibleTuple = ["Alice"];
flexibleTuple = ["Bob", 42];
flexibleTuple = ["Charlie", 30, true, false, true];

console.log(flexibleTuple);