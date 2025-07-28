
const pool = require('../config/db'); // Configuração do pool de conexões PostgreSQL
const bcrypt = require('bcrypt');

exports.getAll = async (req, res) => {
    try {
        const { rows: users } = await pool.query('SELECT id, name, email FROM users');
        res.status(200).json(users);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.get = async (req, res) => {
    try {
        const { rows: [user] } = await pool.query('SELECT id, name, email FROM users WHERE id = $1', [req.params.id]);
        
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
        
        const { rows: [user] } = await pool.query(
            'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
            [name, email, hashPassword]
        );
        
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.update = async (req, res) => {
    try {
        const userId = req.params.id;
        const { name, email } = req.body;
        
        const { rows: [user] } = await pool.query(
            'UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING id, name, email',
            [name, email, userId]
        );
        
        if (!user) {
            return res.status(404).json({ message: 'user not found' });
        }
        
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleted = async (req, res) => {
    try {
        const userId = req.params.id;
        const { rowCount } = await pool.query('DELETE FROM users WHERE id = $1', [userId]);
        
        if (rowCount === 0) {
            return res.status(404).json({ message: 'user not found' });
        }
        
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deletedAll = async (req, res) => {
    try {
        const { rowCount } = await pool.query('DELETE FROM users');
        
        if (rowCount === 0) {
            return res.status(404).json({ message: 'no users found' });
        }
        
        res.status(200).json({ message: 'All users have been deleted.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error when deleting users.' });
    }
};