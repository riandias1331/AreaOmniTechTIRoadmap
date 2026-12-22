import model from "../models/model.js";    

export const createUser = async (req, res) => {
    try {
        const user = new model(req.body);
        await user.save();
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getUsers = async (req, res) => {
    try {
        const users = await model.find();
        res.status(200).json(users);
    } catch (error) {   
        res.status(500).json({ error: error.message });
    }
};

export const updateUser = async (req, res) => {
    try {
        const user = await model.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {   
        res.status(500).json({ error: error.message });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const user = await model.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {   
        res.status(500).json({ error: error.message });
    }
};

export const getUserById = async (req, res) => {
    try {
        const user = await model.findById(req.params.id);   
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        res.status(200).json(user); 
    } catch (error) {   
        res.status(500).json({ error: error.message });
    }
};

export const deleteAllUsers = async (req, res) => {
    try {
        await model.deleteMany({});
        res.status(200).json({ message: "All users deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};