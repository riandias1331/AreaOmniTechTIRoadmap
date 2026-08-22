// Instale o Prisma CLI e o client:

// npm install prisma --save-devnpm install @prisma/client
// Inicie o Prisma:

// npx prisma init
// Isso cria a pasta prisma/ e o arquivo prisma/schema.prisma.

// Configure o datasource no schema.prisma:

// datasource db {  provider = "postgresql"  url      = env("DATABASE_URL")}
// No seu .env, configure a URL do Postgres:

// DATABASE_URL="postgresql://usuario:senha@localhost:5432/nome_do_banco"
// Troque usuario, senha e nome_do_banco pelos seus dados.

// Crie seu modelo no schema.prisma e rode a migração:

// npx prisma migrate dev --name init
// Pronto! O Prisma está configurado para usar PostgreSQL.

// Restore Checkpoint


// // create a rest api Users

// npm install prisma @prisma/client
// npx prisma init

//arquivo: //prisma/schema.prisma
    // datasource db {
    //     provider = "postgres"
    //     url      = env("DATABASE_URL")
    //   }
    
    //   generator client {
    //     provider = "prisma-client-js"
    //   }
    // model User {
    //     id      String   @id @default(auto()) @map("_id") @db.ObjectId
    //     email   String   @unique
    //     name    String
    //     password String
    // }


// npx prisma generate: Sim, sempre que você fizer alterações no esquema do Prisma (schema.prisma), 
        // como adicionar, remover ou modificar tabelas e campos, você precisa rodar o comando prisma 
        // generate para  que o Prisma Client seja atualizado com essas mudanças. 
        // Isso garante que o Prisma Client esteja alinhado com a estrutura do banco de dados.


// npx prisma db push

// npx prisma studio   // abre a base de dados no navegador

//controller:

    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();



// Métodos Comuns do Prisma
//     prisma.user.findUnique: Busca um único registro pelo identificador único (id, email, etc.).
//     prisma.user.findMany: Busca múltiplos registros (opcionalmente com filtros).
//     prisma.user.create: Cria um novo registro.
//     prisma.user.update: Atualiza um registro existente.
//     prisma.user.delete: Exclui um registro.


//     Substitua o modelo manual (User) por prisma.user.
// Use os métodos do Prisma, como findMany, create, e findUnique.
// Certifique-se de inicializar o Prisma Client no início do arquivo.



/**
 * exemplo
 * 
 * //   user de (prisma.user.findMany) vem do model user {}  no schema.prisma
 */
            exports.getUser = async (req, res) => {
                
                try {
                    const users = await prisma.user.findMany(); // Obtém todos os usuários
                    res.status(201).json(users);
                } catch (error) {
                    res.status(500).json({ message: "Erro no servidor, tente novamente" });
                }
            }
            exports.getUsers = async (req, res) => {
                try {
                  const users = await prisma.user.findMany();
                  res.status(200).json(users);
                } catch (error) {
                  res.status(400).json({ message: error.message });
                }
              };
            exports.createUser = async (req, res) => {
                try {
                    const { name, email, password } = req.body;

                    const salt = await bcrypt.genSalt(10); // Gera um salt único para a senha.
                    const hashPassword = await bcrypt.hash(password, salt); // Gera o hash da senha usando o salt.

                                        //   user vem do model user {}  no schema.prisma
                    const user = await prisma.user.create({
                        data: {
                            name,
                            email,
                            password: hashPassword, // Armazena a senha hasheada no banco de dados.
                        },
                    });
                    res.status(201).json(user);
                } catch (error) {
                    res.status(500).json({ message: "Erro no servidor, tente novamente" });
                }
            }
            exports.loginUser = async (req, res) => {
                    try {
                        const { email, password } = req.body;
                                            //   user vem do model user {}  no schema.prisma
                        const user = await prisma.user.findUnique({
                            where: { email },
                        });
                
                        if (!user) {
                            return res.status(404).json({ message: "Usuário não encontrado" });
                        }
                
                        // Verifica se a senha está correta
                        const isMatch = await bcrypt.compare(password, user.password);
                
                        if (!isMatch) {
                            return res.status(400).json({ message: "Credenciais inválidas" });
                        }
                
                        // Gera o token JWT        userId                      date expiration() time logout
                        const token = jwt.sign({ id: user.id }, jwt_secret, { expiresIn: "1h" });
                
                        res.status(200).json({  message: 'Login Efetuado com sucesso', token });
                    } catch (error) {
                        res.status(500).json({ message: error.message });
                    }
                };
            exports.updateUser = async (req, res) => {
                    try {
                        const { id } = req.params; // Obtém o ID do usuário dos parâmetros da URL
                        const { name, email, password } = req.body;
                
                        // Busca o usuário no banco de dados
                        const user = await prisma.user.findUnique({
                            where: { id: Number(id) },
                        });
                
                        if (!user) {
                            return res.status(404).json({ message: "Usuário não encontrado" });
                        }
                
                        // Se houver uma senha nova, gera o hash
                        let updatedData = { name, email };
                        if (password) {
                            const salt = await bcrypt.genSalt(10);
                            const hashPassword = await bcrypt.hash(password, salt);
                            updatedData.password = hashPassword;
                        }
                
                        // Atualiza os dados do usuário
                        const updatedUser = await prisma.user.update({
                            where: { id: Number(id) },
                            data: updatedData,
                        });
                
                        res.status(200).json({ message: "Usuário atualizado com sucesso", user: updatedUser });
                    } catch (error) {
                        res.status(500).json({ message: "Erro no servidor, tente novamente" });
                    }
                };
            exports.deleteUser = async (req, res) => {
                    try {
                        const { id } = req.params; // Obtém o ID do usuário dos parâmetros da URL
                
                        // Verifica se o usuário existe
                        const user = await prisma.user.findUnique({
                            where: { id: Number(id) },
                        });
                
                        if (!user) {
                            return res.status(404).json({ message: "Usuário não encontrado" });
                        }
                
                        // Exclui o usuário do banco de dados
                        await prisma.user.delete({
                            where: { id: Number(id) },
                        });
                
                        res.status(200).json({ message: "Usuário deletado com sucesso" });
                    } catch (error) {
                        res.status(500).json({ message: "Erro no servidor, tente novamente" });
                    }
                };
                
            exports.deletedUserAll = async (req, res) => {
                    try {
                      await prisma.user.deleteMany();
                      res.status(200).json({ message: 'All users have been deleted.' });
                    } catch (error) {
                      res.status(400).json({ message: error.message });
                    }
                  };

// middleware

        