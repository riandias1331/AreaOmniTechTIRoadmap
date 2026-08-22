// tuples.ts
// Tuples in TypeScript
let user1: [ number, string, boolean ] = [ 1, "John Doe", true ];
console.log(user1);
// Accessing tuple elements
user1.push("extra"); // This will cause an error because the tuple expects only three elements
let userWithOptional: [ number, string, boolean? ] = [ 1, "John Doe" ]; // The boolean is optional
