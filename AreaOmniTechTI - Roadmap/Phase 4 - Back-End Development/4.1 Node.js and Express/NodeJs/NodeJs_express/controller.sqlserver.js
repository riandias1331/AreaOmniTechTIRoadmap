const sql = require('mssql');
const config = require('../config/db'); // Configuração do SQL Server
const bcrypt = require('bcrypt');

exports.getAll = async (req, res) => {
    try {
        await sql.connect(config);
        const result = await sql.query`SELECT id, name, email FROM users`;
        res.status(200).json(result.recordset);
    } catch (error) {
        res.status(400).json({ message: error.message });
    } finally {
        sql.close();
    }
};

exports.get = async (req, res) => {
    try {
        await sql.connect(config);
        const result = await sql.query`SELECT id, name, email FROM users WHERE id = ${req.params.id}`;
        
        if (result.recordset.length === 0) {
            return res.status(404).json({ message: 'user not found' });
        }

        res.status(200).json(result.recordset[0]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    } finally {
        sql.close();
    }
};

exports.create = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);
        
        await sql.connect(config);
        const result = await sql.query`
            INSERT INTO users (name, email, password) 
            OUTPUT INSERTED.id, INSERTED.name, INSERTED.email
            VALUES (${name}, ${email}, ${hashPassword})
        `;
        
        res.status(201).json(result.recordset[0]);
    } catch (error) {
        res.status(400).json({ message: error.message });
    } finally {
        sql.close();
    }
};

exports.update = async (req, res) => {
    try {
        const userId = req.params.id;
        const { name, email } = req.body;
        
        await sql.connect(config);
        const result = await sql.query`
            UPDATE users 
            SET name = ${name}, email = ${email} 
            OUTPUT INSERTED.id, INSERTED.name, INSERTED.email
            WHERE id = ${userId}
        `;
        
        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ message: 'user not found' });
        }
        
        res.status(200).json(result.recordset[0]);
    } catch (error) {
        res.status(400).json({ message: error.message });
    } finally {
        sql.close();
    }
};

exports.deleted = async (req, res) => {
    try {
        const userId = req.params.id;
        
        await sql.connect(config);
        const result = await sql.query`DELETE FROM users WHERE id = ${userId}`;
        
        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ message: 'user not found' });
        }
        
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    } finally {
        sql.close();
    }
};

exports.deletedAll = async (req, res) => {
    try {
        await sql.connect(config);
        const result = await sql.query`DELETE FROM users`;
        
        res.status(200).json({ message: 'All users have been deleted.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error when deleting users.' });
    } finally {
        sql.close();
    }
};