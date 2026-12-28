const User = require('../models/UserModel.js');

exports.renderPage = async(req, res) => {
        res.render('page.ejs')

}

exports.loginPage = async(req, res) => {
    res.render('login.ejs')
}

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users', error });
    }
}

exports.createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'Email já está em uso' });
        }



        const user = await User.create({ name, email, password });
        console.log(user)
        res.status(201).render('login');
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error });
    }
}

exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const updateUser = req.body;
        const updatedUser = await User.findByIdAndUpdate(id, updateUser, { new: true });
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: 'Error updating user', error });
    }
}

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);
        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting user', error });
    }
}


exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;



        const user = await User.findOne({ email });
        if (!user) {
            console.log('email inválido')
            return res.status(400).json({ error: 'Usuário não encontrado' });
        }


        // const isPasswordValid = await bcrypt.compare(password, user.password);

        // if (!isPasswordValid) {
        //     console.log('Senha inválida')
        //     return res.status(400).json({ error: 'Senha inválida' });
        // }

        console.log('Login bem-sucedido:', user);
        res.status(200).redirect('/home')
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};