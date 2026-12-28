// src/controllers/usersController.js
import User from '../models/UserModel.js'; // Use import and remember the .js extension
// import bcrypt from 'bcrypt'; // Uncomment if you're using bcrypt for password hashing

export const renderPage = async (req, res) => {
    res.render('page.ejs');
};

export const loginPage = async (req, res) => {
    res.render('login.ejs');
};

export const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        // Log the error for debugging purposes
        console.error('Error fetching users:', error);
        res.status(500).json({ message: 'Error fetching users', error: error.message });
    }
};

export const createUser = async (req, res) => {
    try {
        // Note: Your User schema only has email and password.
        // If you intend to store 'name', you need to add it to your UserModel.js schema.
        const { email, password } = req.body; // Removed 'name' as it's not in the schema

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'Email já está em uso' });
        }

        // Hash the password before saving (HIGHLY RECOMMENDED FOR SECURITY)
        // const hashedPassword = await bcrypt.hash(password, 10); // 10 is the salt rounds

        // Create user with hashed password
        // const user = await User.create({ email, password: hashedPassword });
        const user = await User.create({ email, password }); // Using plain password for now, but hash it!

        console.log('User created:', user);
        // Redirect to login page after successful registration
        res.status(201).redirect('/login'); // Use redirect for client-side navigation
    } catch (error) {
        // Log the error for debugging purposes
        console.error('Error creating user:', error);
        res.status(500).json({ message: 'Error creating user', error: error.message });
    }
};

export const updateUser = async (req, res) => {
    try {
        // Assuming 'id' comes from URL parameters (e.g., /users/:id)
        const { id } = req.params;
        const updateUser = req.body;

        // If password is being updated, it should also be hashed
        // if (updateUser.password) {
        //   updateUser.password = await bcrypt.hash(updateUser.password, 10);
        // }

        const updatedUser = await User.findByIdAndUpdate(id, updateUser, { new: true });
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(updatedUser);
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ message: 'Error updating user', error: error.message });
    }
};

export const deleteUser = async (req, res) => {
    try {
        // Assuming 'id' comes from URL parameters (e.g., /users/:id)
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);
        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ message: 'Error deleting user', error: error.message });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            console.log('Email inválido ou usuário não encontrado');
            return res.status(400).json({ error: 'Usuário não encontrado' });
        }

        // Uncomment and use bcrypt.compare for proper password validation
        // const isPasswordValid = await bcrypt.compare(password, user.password);

        // if (!isPasswordValid) {
        //     console.log('Senha inválida');
        //     return res.status(400).json({ error: 'Senha inválida' });
        // }

        // For now, without bcrypt, a simple direct comparison (NOT SECURE FOR PRODUCTION)
        if (password !== user.password) { // REMOVE THIS LINE IN PRODUCTION AND USE BCRYPT!
            console.log('Senha inválida');
            return res.status(400).json({ error: 'Senha inválida' });
        }


        console.log('Login bem-sucedido:', user);
        res.status(200).redirect('/home'); // Redirect to home page
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: error.message });
    }
};