const mongoose = require('mongoose');


// Model Nodejs
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },  
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },  
}, {
    timestamps: true,
});

export default mongoose.model('User', UserSchema);

/**
 * Exemplo CRUD com Mongoose
 */


// URL de conexão (local ou Atlas)
const uri = 'mongodb://localhost:27017/meuBanco';

// Definindo o schema e o modelo
const usuarioSchema = new mongoose.Schema({
    nome: String,
    idade: Number,
});

const Usuario = mongoose.model('Usuario', usuarioSchema);

async function main() {
    try {
        await mongoose.connect(uri);
        console.log('✅ Conectado ao MongoDB com Mongoose');

    // ------------------ CREATE ------------------
        // 🟢 CREATE - Inserir documento
        const novoUsuario = new Usuario({ nome: 'Rian', idade: 20 });
        await novoUsuario.save();
        console.log('👤 Usuário inserido:', novoUsuario);
        
        // 🟢 CREATE - Inserir vários documentos
        const usuarios1 = [
            { nome: 'Alice', idade: 25 },
            { nome: 'Bob', idade: 30 },
        ];
        await Usuario.insertMany(usuarios1);
        console.log('👥 Usuários inseridos:', usuarios1);

        // create
        const User = r
        const { name, email } = req.body;
        const user = await User.create({ name, email });
        console.log('👤 Usuário criado')

    // ------------------ READ ------------------

        // 🔵 READ - Buscar todos os documentos
        const usuarios = await Usuario.find();
        console.log('📄 Usuários encontrados:', usuarios);

        // 🔵 READ - Buscar um documento específico
        const usuarioRian = await Usuario.findOne({ nome: 'Rian' });
        console.log('📄 Usuário encontrado:', usuarioRian);

        // 🔵 READ - id
        const usuarioPorId = await Usuario.findById(novoUsuario._id);
        console.log('📄 Usuário encontrado por ID:', usuarioPorId);


    // ------------------ UPDATE ------------------

        // 🟡 UPDATE - Atualizar documento
        await Usuario.updateOne({ nome: 'Rian' }, { $set: { idade: 21 } });
        console.log('✏️ Usuário atualizado');

        // 🟡 UPDATE - Atualizar vários documentos
        await Usuario.updateMany({ idade: { $gte: 25 } }, { $set: { idade: 26 } });
        console.log('✏️ Usuários atualizados');

        // 🟡 UPDATE - id
        const usuarioAtualizado = await Usuario.findByIdAndUpdate(novoUsuario._id, { idade: 22 }, { new: true });
        console.log('✏️ Usuário atualizado por ID:', usuarioAtualizado);


    // ------------------ DELETE ------------------
        // 🔴 DELETE - Deletar documento
        await Usuario.deleteOne({ nome: 'Rian' });
        console.log('❌ Usuário deletado');

        // 🔴 DELETE - Deletar vários documentos
        await Usuario.deleteMany({ idade: { $lt: 25 } });
        console.log('❌ Usuários deletados');

        // 🔴 DELETE - id
        await Usuario.findByIdAndDelete(novoUsuario._id);
        console.log('❌ Usuário deletado por ID');

        
    } catch (erro) {
        console.error('Erro ao conectar ou executar comandos:', erro);
    } finally {
        await mongoose.disconnect();
        console.log('🔒 Conexão encerrada');
    }

    
}

main();