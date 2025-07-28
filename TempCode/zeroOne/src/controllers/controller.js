const User = require('../models/model');

exports.getUsers = async(req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users', error });
    }
}

exports.createUser = async(req, res) => {
    try {
        const { name, email, password } = req.body;
        const user = await User.create({
            name,
            email,
            password
        })
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error });
    }
}

exports.updateUser = async(req, res) => {
    try {
        const userId = req.params.id;
        const newUser = req.body;
        const user = await User.findByIdAndUpdate(iuserId, newUser, { new: true }); 
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    }
    catch (error) {
        res.status(500).json({ message: 'Error updating user', error });
    }   
}

exports.deleteUser = async(req, res) => {
    try {
        const user = await User.deleteMany()
        if(!user){
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting user', error });
    }
}