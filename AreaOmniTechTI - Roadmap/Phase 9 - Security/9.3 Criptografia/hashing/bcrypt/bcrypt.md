/*
Bcrypt Mongodb
            */

            // recente Mongodb (colocar apenas no model)
            userSchema.pre('save', async function (next) {
                if (!this.isModified('password')) return next()

                try {
                    const salt = await bcrypt.genSalt(10)
                    this.password = await bcrypt.hash(this.password, salt)
                    next()
                } catch (err) {
                    next(err)
                }
            })


                / //////////////////////////////////////////////////////////////
            const userSchema = new Schema<IUser> ({
                name: {
                    type: String,
                    required: true
                },
                email: {
                    type: String,
                    required: true
                },
                password: {
                    type: String,
                    required: true
                },
                createdAt: {
                    type: Date,
                    default: Date.now
                },
                updateAt: {
                    type: Date
                }
            })


            // recente Mongodb (colocar apenas no model)
            userSchema.pre('save', async function (next: (err?: Error) => void) {
            const user = this as IUser
            if (!user.isModified('password')) return next()

            try {
                const salt = await bcrypt.genSalt(10)
                user.password = await bcrypt.hash(user.password, salt)
                next()
            } catch (err) {
                next(err as Error)
            }
            })

            const User = mongoose.model<IUser>("User", userSchema)

            export default User



// postgresql

            // npm i bcrypt

            const bcrypt = require('bcryptjs');

            // Hash de uma senha
            const saltRounds = 10;
            const myPassword = 'minhasenha123';

            bcrypt.hash(myPassword, saltRounds, (err, hash) => {
                if (err) throw err;
                console.log(`Senha hash: ${hash}`);

                // Verificando a senha
                bcrypt.compare(myPassword, hash, (err, res) => {
                    if (err) throw err;
                    console.log(res); // true se as senhas coincidirem
                });
            });


            // ###

            const User = 'Models'; // Modelo representando a coleção de usuários no banco de dados.
            const bcrypt = require('bcrypt'); // Biblioteca para hashing de senhas.

            exports.create = async (req, res) => {
                try {
                    const { name, email, password } = req.body; // Desestrutura os dados do corpo da requisição.

                    const salt = await bcrypt.genSalt(10); // Gera um salt único para a senha.
                    const hashPassword = await bcrypt.hash(password, salt); // Gera o hash da senha usando o salt.

                    const user = await User.create({
                        name,
                        email,
                        password: hashPassword // Armazena a senha hasheada no banco de dados.
                    });

                    res.status(201).json(user); // Retorna o usuário criado com sucesso.
                } catch (error) {
                    res.status(400).json({ message: error.message }); // Retorna um erro caso algo falhe.
                }
            };


            /*
            Bcrypt postgresql
            */


            // npm i bcrypt pg

            const bcrypt = require('bcrypt');
            const { Pool } = require('pg');

            // Configuração do pool do PostgreSQL
            const pool = new Pool({
                user: 'seu_usuario',
                host: 'localhost',
                database: 'seu_banco',
                password: 'sua_senha',
                port: 5432,
            });

            // Função para criar usuário com senha hasheada
            async function createUser(name, email, password) {
                try {
                    const salt = await bcrypt.genSalt(10);
                    const hashPassword = await bcrypt.hash(password, salt);

                    const query = `
                                INSERT INTO users (name, email, password)
                                VALUES ($1, $2, $3)
                                RETURNING id, name, email
                            `;
                    const values = [name, email, hashPassword];

                    const result = await pool.query(query, values);
                    return result.rows[0];
                } catch (error) {
                    throw error;
                }
            }

            // Exemplo de uso
            // (async () => {
            //     const user = await createUser('João', 'joao@email.com', 'senha123');
            //     console.log(user);
            // })();


