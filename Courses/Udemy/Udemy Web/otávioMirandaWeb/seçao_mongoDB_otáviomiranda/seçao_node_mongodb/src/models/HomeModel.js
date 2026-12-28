const mongoose = require('mongoose')

const HomeSchema = new mongoose.Schema({
   
    titulo: { type: String, required: true },
    descricao: String,
    data: { type: Date }
})

//no caso mongodbatlas: databaseUdemy.homedatabase                              
const HomeModel = mongoose.model('homedatabase', HomeSchema)

module.exports = HomeModel