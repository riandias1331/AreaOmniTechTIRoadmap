import dotenv from 'dotenv';
dotenv.config();
import User from '../models/Models.js';
import jwt from 'jsonwebtoken';
const jwtSecret = process.env.JWT_SECRET;


export const getUsersAll = async (req, res) => {
    try {
        const users = await User.find();

        if (!users) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(users);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

export const getUserById = async (req, res) => {
    try {
        const { userId } = req.params.id;
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

export const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const user = await User.create({
            name,
            email,
            password
        })   

        // token
        const token = jwt.sign({ id: user._id }, jwtSecret, { expiresIn: '1h' });
        console.log(token, user);
        res.status(201).json({ message: 'User created successfully', token, user });
    } catch (error) {
        res.status(409).json({ message: error.message });
    }
}

export const updateUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const { name, email, password } = req.body;
        const updatedUser = await User.findByIdAndUpdate(userId, {
            name,
            email,
            password
        }, { new: true });  

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ UserUpdated: updatedUser });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

export const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await User.findByIdAndDelete(userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }   
}

export const deleteUsersAll = async (req, res) => {
    try {
        await User.deleteMany();
        res.status(200).json({ message: 'All users deleted successfully' });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }       
}