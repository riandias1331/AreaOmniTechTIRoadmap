// src/util/generateToken.jwt.js

const jwt = require('jsonwebtoken');

const user = {
    id: '12345',
    username: 'rian',
    role: 'admin',
    department: "IT",
    acessLevel: 4
}

const token = jwt.sign(user, process.env.jwtsecret, { expiresIn: '1h'}) // Token válido por 1 hora
console.log(`Token Jwt for:, token ${user.role} `);
// console.log("Token Jwt for:", token);



// package.json
// "token": node src/util/generatetoken.js