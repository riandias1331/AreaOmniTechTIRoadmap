const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcrypt');

exports.getAll = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: { id: true, name: true, email: true }
        });
        res.status(200).json(users);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.get = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: parseInt(req.params.id) },
            select: { id: true, name: true, email: true }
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
        
        const user = await prisma.user.create({
            data: { name, email, password: hashPassword },
            select: { id: true, name: true, email: true }
        });
        
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.update = async (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        const { name, email } = req.body;
        
        const user = await prisma.user.update({
            where: { id: userId },
            data: { name, email },
            select: { id: true, name: true, email: true }
        });
        
        res.status(200).json(user);
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'user not found' });
        }
        res.status(400).json({ message: error.message });
    }
};

exports.deleted = async (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        
        await prisma.user.delete({
            where: { id: userId }
        });
        
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'user not found' });
        }
        res.status(400).json({ message: error.message });
    }
};

exports.deletedAll = async (req, res) => {
    try {
        const { count } = await prisma.user.deleteMany();
        
        if (count === 0) {
            return res.status(404).json({ message: 'no users found' });
        }
        
        res.status(200).json({ message: 'All users have been deleted.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error when deleting users.' });
    }
};
