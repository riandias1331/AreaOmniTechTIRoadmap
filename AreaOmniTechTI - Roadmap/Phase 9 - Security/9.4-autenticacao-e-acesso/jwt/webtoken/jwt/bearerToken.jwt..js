// npm i jsonwebtoken
// bearertoken.jwt.js
//     // In real apps, validate user credentials from DB
// jwt = require("jsonwebtoken")

// Generate a Random JWT Secret Key
    // node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
    // resposta= '2a3c02f5b92f4ea34d9ae0b72a325aa3170dcf2882e74d7a037d259563d306d8'


// arquivo ENV:  JWT_SECRET="2a3c02f5b92f4ea34d9ae0b72a325aa3170dcf2882e74d7a037d259563d306d8"





// middlware/Auth.js
        // const jwt = require('jsonwebtoken');
        // const jwt_secret = process.env.JWT_SECRET;
        // console.log('JWT Secret:', jwt_secret); 

        // exports.authenticateToken = (req, res, next) => {
        //   const authHeader = req.headers['authorization'];
        //   const token = authHeader && authHeader.split(' ')[1];

        //   if (!token) {
        //     return res.status(401).json({ message: 'Token não fornecido' });
        //   }

        //   jwt.verify(token, jwt_secret, (err, user) => {
        //     if (err) {
            //       return res.status(403).json({ message: 'Token inválido ou expirado', err });
        //     }

        //     req.user = user;
        //     next();
        //   });
        // };
        





// model postgres
            // import jwt ....
            /**
             *  const hashedPassword = await bcrypt.hash(password, 10);
                    const result = await pool.query(
                        "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
                        [name, email, hashedPassword]
                    );
                    // return result.rows[0];
                    const user = result.rows[0];

                    const token = jwt.sign({ id: user.id }, jwt_secret, { expiresIn: "1h" });

                    console.log('Token: ', token);
                    return { token, user: { id: user.id, name: user.name, email: user.email } };



                    import middlewrs/auth.js  routes
            */


//controller  mongodb
            const jwt_secret = process.env.JWT_SECRET


            // Gera o token JWT     vai deixar o id no token               token expira em: 1m, 1hr 1d....
            const token = jwt.sign({ id: user.id }          , jwt_secret, { expiresIn: "1h" });
            res.status(200).json({  message: 'Login Efetuado com sucesso', token });

            // ex: {
            // exports.createUser = async (req, res) => {
            //  try { 
            //      const user = await User.create(req.body); 
            
            //      // Gerar o token JWT após a criação do usuário 
            //      const token = jwt.sign({ id: user.id }, jwt_secret, { expiresIn: "1h" });
            
            //      res.status(201).json({ message: 'User created successfully', token });
            //  } catch (error) {
            //      res.status(400).json({ message: error.message }); }     
            // };
            // }


            
///// controller prisma

        exports.createUser = async (req, res) => {
            try {
                const { name, email, password } = req.body;  

            const salt = await bcrypt.genSalt(10); // Gera um salt único para a senha.
            const hashPassword = await bcrypt.hash(password, salt); // Gera o hash da senha usando o salt.
            
            const user = await prisma.user.create({
            data: {
                name,  
                email,
                password: hashPassword,
            },  
            });  

            const token = jwt.sign({ id: user.id }, jwt_secret, { expiresIn: "1h" });

            console.log('Token: ', token);
            // res.status(201).json({ message: 'User created successfully', token, user });
            res.status(201).json({ message: 'User created successfully', token, user });
        } catch (error) {
            res.status(400).json({ message: error.message });  
        }  
        };  



//controller Login
        exports.register = async (req, res) => {
            try {
            const { email, password } = req.body;    
        
            const salt = await bcrypt.genSalt(10);
            const hashPassword = await bcrypt.hash(password, salt);
        
            const existingUser = await prisma.user.findUnique({
                where: { email },
            });    
        
            if (existingUser) {
                return res.status(400).render('register', { error: 'Email já está em uso' });
            }    
        
            const user = await prisma.user.create({
                data: {
                email,    
                password: hashPassword,
                },
            });    
        
            console.log(user);
            // Redirecionar para a página de login após o registro
            res.status(201).redirect('/login'); 
            } catch (error) {
            res.status(400).json({ message: error.message });    
            }
        };    
        
        // Login
        exports.login = async (req, res) => {
            try {
            const { email, password } = req.body;    
        
            const user = await prisma.user.findUnique({
                where: { email },
            });    
        
            if (!user) {
                console.log('Usuário não encontrado');
                return res.status(400).render('login', { error: 'Usuário não encontrado' });
            }    
        
            const isPasswordValid = await bcrypt.compare(password, user.password);
        
            if (!isPasswordValid) {
                console.log('Senha inválida');
                return res.status(400).render('login', { error: 'Senha inválida' });
            }    
        
            const token = jwt.sign({ id: user.id }, jwt_secret, { expiresIn: "1d" });
        
            console.log('Login bem-sucedido:', user);
            console.log('Token:', token);
            // Renderizar a página 'Page' após o login bem-sucedido
            res.render('Page');
            } catch (error) {
            res.status(500).json({ message: error.message });    
            }
        };    

// rotas        
        const express = require("express");
        const router = express.Router();
        const Controller = require("./src/controllers/Controller.js"); 
        const auth = require("./src/middlwares/auth.js"); 

        // Rotas privadas (requerem autenticação)
        router.get("/users", auth.authenticateToken, Controller.getUsers); 
        router.delete("/users", auth.authenticateToken, Controller.deletedUserAll); 



        // Rotas públicas
        router.get("/", Controller.renderHome);
        router.get("/login", Controller.getlogin);
        router.get("/register", Controller.getregister);
        router.post("/register", Controller.register); 
        router.post("/login", Controller.login);

        module.exports = router;

        



///////////////////////////////////////////////



const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const SECRET_KEY = 'your_secret_key';

// Middleware to verify JWT
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
}

// Route to login and get a token
app.post('/login', (req, res) => {
    // In real apps, validate user credentials from DB
    const username = req.body.username;
    const user = { name: username };

    const accessToken = jwt.sign(user, SECRET_KEY, { expiresIn: '1h' });
    res.json({ accessToken });
});

// Protected route
app.get('/protected', authenticateToken, (req, res) => {
    res.json({ message: 'This is protected', user: req.user });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});