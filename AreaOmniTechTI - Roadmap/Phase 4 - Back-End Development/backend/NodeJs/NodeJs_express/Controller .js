const User = "Models"

exports.getUser = async(req, res) => {
    try {
        const user = await user.find()
        res.status(200).json(user)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

exports.createUser = async(req, res) => {
    try {
        const { name, email, password } = req.body
        const user = await user.create({
            name,
            email,
            password
        })
        res.status(201).json(user)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

exports.updateUser = async(req, res) => {
    try {
        const userId = req.params.id
        const updateUser = req.body
        const user = user.findAndUpdate(userId, updateUser, { new: true })

        if(!user){
            res.status(400).json({ message: "Usuário não encontrado" })
        } res.status(200).json(user)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

exports.deletedUser = async(req, res) => {
    try {
        const userId = req.params.id
        const user = user.findAndDelete(userId)
        
        if(!user){
            res.status(400).json({ message: "Usuário não encontrado" })
        } res.status(200).json({ message: "Usuário deletado" })

    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

exports.loginUser = async(req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user || user.password !== password) {
            return res.status(401).json({ message: "Credenciais inválidas" });
        }

        res.status(200).json({ message: "Login bem-sucedido", user });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}   
    
exports.registerUser = async(req, res) => {
    try {
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ message: "Usuário já registrado" });
        }

        const newUser = await User.create({
            name,
            email,
            password
        });

        res.status(201).json({ message: "Usuário registrado com sucesso", newUser });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}