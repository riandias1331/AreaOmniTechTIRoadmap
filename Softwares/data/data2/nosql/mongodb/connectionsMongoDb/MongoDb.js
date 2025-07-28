// Nodejs e Express

// npm i express mongoose dotenv nodemon

// .env: PORT=3333,  CONNECTION='mongooseString'


const mongoose = require('mongoose')

mongoose.connect(process.env.CONNECTION)
    .then(() => {
        console.log('Connected')
        app.emit('DataBase')
    })
    .catch((error) => console.log(error))

app.on('DataBase', () => {
    app.listen(port, () => {
        console.log('Server is Running')
    })
})



// models/User.js
  const mongoose = require('mongoose');

  const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    age: Number,
  });

  const User = mongoose.model('User', userSchema);

  module.exports = User;


function crud(){
  async function get(crudTeste) {
    const { name, email, password } = req.body;
    const user = new User({ name, email, password });
    await user.save();
  }

  //post
  async function post(crudTeste) {
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password });
    res.status(201).json(user);
  }

  //put
  async function put(crudTeste) {
    const userId = req.params.id;
    const updatedData = req.body;
    const user = await User.findByIdAndUpdate(userId, updatedData, { new: true });
    res.status(201).json(user);
  }


  //delete
  async function deleted(crudTeste) {
    const userId = req.params.id;
    const user = await User.findByIdAndDelete(userId);
    res.status(200).json({ message: 'Usuário deletado com sucesso' });
  }
}

// métodos
  User.save()
  User.find()