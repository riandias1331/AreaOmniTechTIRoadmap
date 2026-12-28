const User = require('../models/User');

exports.getAllUsers = async(req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving users", error });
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
        res.status(201).json(user, "users created successfully");
    } catch (error) {
        res.status(500).json({ message: "Error creating user", error });
    }
}
exports.updateUser = async(req, res) => {
    try {
        const userId = req.params.id;
        const userData = req.body;
        const updateUser = await User.findByIdAndUpdate(userId, userData, { new: true });
        if (!updateUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(updateUser);
    } catch (error) {
        res.status(500).json({ message: "Error updating user", error });
    }
}
exports.deleteUser = async(req, res) => {
    try{
        const userId = req.params.id;
        const deletedUser = await User.findByIdAndDelete(userId);
        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting user", error });
    }
}