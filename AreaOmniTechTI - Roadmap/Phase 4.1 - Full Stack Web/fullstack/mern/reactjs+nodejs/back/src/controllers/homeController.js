const User = require('../models/userModel')

exports.getAll = async(req, res) => {
    try{
        const users = await User.find()
        res.status(200).json(users)
    }
    catch (error) {
        console.log('Error fetching users:', error);
        res.status(500).json({ message: 'Error fetching users' })
        throw error;
    }
}

exports.create = async(req, res) => {
    try{
        const { name, email, password } = req.body
        const user = await User.create({ 
            name, 
            email,
            password 
        })
        res.status(201).json(user)
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
}