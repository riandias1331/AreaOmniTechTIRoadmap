const mongoose = require('mongoose');

const UserSchemma = new mongoose.Schema({  
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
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

const User = mongoose.model('User', UserSchemma);

class UserModel {
    constructor(body) {
        this.body = body
        this.errors = []
        this.user = null
    }

    async register() {
        this.validate()
        if (this.errors.length > 0) return

        this.user = await User.create(this.body)
    }

    validate() {
        // Email is valid
        // password 3 - to caracters
        if (!this.body.name) this.errors.push('O nome é obrigatório.')
        if (!this.body.email) this.errors.push('O email é obrigatório.')
        if (!this.body.password) this.errors.push('A senha é obrigatória.')
    }
}

module.exports = User;