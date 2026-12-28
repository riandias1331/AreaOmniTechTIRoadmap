const Users = require('../models/UsersModel.js')

exports.getUsers = async() => {
    try {  
        const users = await Users.find()
        res.status(200).josn(users)
        
    } catch (error) {
        res.status(400).josn({ message: error.message })
    }
}
exports.getUser = async() => {
    try {  
        const UserId = req.params.id
        const user = await Users.findById(UserId)
        res.status(200).josn(user)
        
    } catch (error) {
        res.status(400).josn({ message: error.message })
    }
}
exports.createUser = async() => {
    try {
        const { name, email, password } = req.body
        const user = await Users.create({
            name,
            email,
            password
        })
        res.status(201).josn(user)
        
    } catch (error) {
        res.status(400).josn({ message: error.message })
    }
}
exports.updateUser = async() => {
    try {  
        const UserId = req.params.id
        const updateUser = req.body
        const user = await Users.findByIdAndUpdate(UserId, updateUser, { new: true })
        if(!user){
            res.status(400).josn({ message: 'Usuário não encontrado' })
        }
        res.status(200).josn(user)
        
    } catch (error) {
        res.status(400).josn({ message: error.message })
    }
}
exports.deleted = async() => {
    try {  
        const deleteUser = req.body
        const user = await Users.deleted(deleteUser)
        if(!user){
            res.status(400).josn({ message: 'Usuário não encontrado' })
        }
        res.status(200).josn(user)
        
    } catch (error) {
        res.status(400).josn({ message: error.message })
    }
}
exports.deletedUser = async() => {
    try {  
        const UserId = req.params.id
        const deleteUser = req.body
        const user = await Users.findByIdAndDelete(deleteUser, UserId)
        if(!user){
            res.status(400).josn({ message: 'Usuário não encontrado' })
        }
        res.status(200).josn(user)
        
    } catch (error) {
        res.status(400).josn({ message: error.message })
    }
}