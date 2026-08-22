const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,

    },
    email: {
        type: String,
        required: true,
        
    },
    password: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Middleware para hash da senha antes de salvar
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next(); // Se a senha não foi modificada, não faz nada
    }

    try {
        const salt = await bcrypt.genSalt(10); // Gera o salt
        this.password = await bcrypt.hash(this.password, salt); // Hash da senha
        next();
    } catch (error) {
        next(error); // Passa o erro para o próximo middleware
    }
});

// Método para validar a senha
userSchema.methods.isValidPassword = async function (password) {
    return await bcrypt.compare(password, this.password); // Compara a senha fornecida com o hash armazenado
};

const User = mongoose.model('User', userSchema);

module.exports = User;




// bcrypt
// Bcrypt password before saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const bcrypt = await import('bcrypt');
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});