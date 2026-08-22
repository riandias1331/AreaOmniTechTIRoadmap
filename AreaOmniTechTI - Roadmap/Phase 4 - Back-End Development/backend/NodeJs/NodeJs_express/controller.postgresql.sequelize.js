const { User } = require('../models');
const bcrypt = require('bcrypt');

exports.getAll = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'name', 'email']
        });
        res.status(200).json(users);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.get = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: ['id', 'name', 'email']
        });

        if (!user) {
            return res.status(404).json({ message: 'user not found' });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.create = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);
        
        const user = await User.create({
            name,
            email,
            password: hashPassword
        });
        
        // Não retornar a senha
        const userResponse = user.toJSON();
        delete userResponse.password;
        
        res.status(201).json(userResponse);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.update = async (req, res) => {
    try {
        const userId = req.params.id;
        const { name, email } = req.body;
        
        const [updated] = await User.update(
            { name, email },
            { where: { id: userId }, returning: true }
        );
        
        if (updated === 0) {
            return res.status(404).json({ message: 'user not found' });
        }
        
        const user = await User.findByPk(userId, {
            attributes: ['id', 'name', 'email']
        });
        
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleted = async (req, res) => {
    try {
        const userId = req.params.id;
        const deleted = await User.destroy({
            where: { id: userId }
        });
        
        if (deleted === 0) {
            return res.status(404).json({ message: 'user not found' });
        }
        
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deletedAll = async (req, res) => {
    try {
        const deleted = await User.destroy({
            where: {},
            truncate: true
        });
        
        res.status(200).json({ message: 'All users have been deleted.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error when deleting users.' });
    }
};