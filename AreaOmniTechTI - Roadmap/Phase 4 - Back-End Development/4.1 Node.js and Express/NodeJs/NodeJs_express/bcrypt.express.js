// npm i bcrypt

const bcrypt = require('bcryptjs');


// recente Mongodb (colocar apenas no model)
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()

  try {
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
    next()
  } catch (err) {
    next(err)
  }
})

// postgresql
  // model

import bcrypt from 'bcrypt'
export const createUserService = async (name, email, password) => {
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(
            "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
            [name, email, hashedPassword]
        );
        return result.rows[0];
    } catch (error) {
        console.error("Erro ao criar usuário:", error);
        throw error;
    }
};




// Hash de uma senha
const saltRounds = 10;
const myPassword = 'minhasenha123';

bcrypt.hash(myPassword, saltRounds, (err, hash) => {
    if (err) throw err;
    console.log(`Senha hash: ${hash}`);
    
    // Verificando a senha
    bcrypt.compare(myPassword, hash, (err, res) => {
        if (err) throw err;
        console.log(res); // true se as senhas coincidirem
    });
});


// ###

const User = 'Models'; // Modelo representando a coleção de usuários no banco de dados.
const bcrypt = require('bcrypt'); // Biblioteca para hashing de senhas.

exports.create = async (req, res) => {
    try {
        const { name, email, password } = req.body; // Desestrutura os dados do corpo da requisição.
        
        const salt = await bcrypt.genSalt(10); // Gera um salt único para a senha.
        const hashPassword = await bcrypt.hash(password, salt); // Gera o hash da senha usando o salt.
        
        const user = await User.create({
            name,
            email,
            password: hashPassword // Armazena a senha hasheada no banco de dados.
        });
        
        res.status(201).json(user); // Retorna o usuário criado com sucesso.
    } catch (error) {
        res.status(400).json({ message: error.message }); // Retorna um erro caso algo falhe.
    }
};


