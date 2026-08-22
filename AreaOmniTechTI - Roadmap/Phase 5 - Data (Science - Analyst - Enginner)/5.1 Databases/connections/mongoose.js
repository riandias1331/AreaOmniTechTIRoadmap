const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    age: {
        type: String,
        required: true
    }
})

export default mongoose.model('User', userSchema)



///// In server.js

const User = require('./models/user.js')



mongoose.connect('mongodb+srv://........')
    .then(() => console.log('DataBase is Connected'))
    .catch(() => console.log('DataBase is not Connected'))