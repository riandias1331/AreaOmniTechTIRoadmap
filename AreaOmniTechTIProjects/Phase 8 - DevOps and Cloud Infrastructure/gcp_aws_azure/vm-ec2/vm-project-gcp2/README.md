# Backend Node.js com MongoDB

Projeto backend com Node.js, Express, MongoDB, CORS e JWT Authentication.

## Stack Utilizado

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticação
- **CORS** - Compartilhamento de recursos entre origens
- **bcryptjs** - Hashing de senhas

## Estrutura do Projeto

```
.
├── models/
│   └── userModel.js          # Modelo de usuário
├── controllers/
│   └── userController.js     # Lógica de negócio
├── routes/
│   └── userRoutes.js         # Definição de rotas
├── middleware/
│   └── authMiddleware.js     # Middleware de autenticação
├── views/
│   └── index.html            # Página de documentação
├── server.js                 # Arquivo principal
├── .env                      # Variáveis de ambiente
├── .gitignore
└── package.json
```

## Instalação

1. **Clone ou copie o projeto**

2. **Instale as dependências:**
```bash
npm install
```

3. **Configure o arquivo .env:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/backend-nodejs
JWT_SECRET=seu_jwt_secret_aqui_mude_em_producao
NODE_ENV=development
```

4. **Certifique-se que o MongoDB está rodando**

## Executar o Projeto

### Modo desenvolvimento (com nodemon):
```bash
npm run dev
```

### Modo produção:
```bash
npm start
```

O servidor estará disponível em `http://localhost:5000`

## Exemplos de Uso

### Registrar Usuário
```bash
POST /api/users/register
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "senha123"
}
```

### Fazer Login
```bash
POST /api/users/login
Content-Type: application/json

{
  "email": "joao@example.com",
  "password": "senha123"
}
```

### Acessar Rotas Protegidas
Adicione o header:
```
Authorization: Bearer seu_token_jwt_aqui
```

### Obter Perfil
```bash
GET /api/users/me
Authorization: Bearer seu_token_jwt_aqui
```

## Recursos

- ✅ Autenticação com JWT
- ✅ Hash de senhas com bcryptjs
- ✅ CORS configurado
- ✅ Middleware de autenticação
- ✅ Controle de acesso (roles: user/admin)
- ✅ CRUD de usuários
- ✅ Validação de entrada
- ✅ Tratamento de erros

## Variáveis de Ambiente

- `PORT` - Porta do servidor (padrão: 5000)
- `MONGODB_URI` - URL de conexão do MongoDB
- `JWT_SECRET` - Secret para assinar JWTs
- `NODE_ENV` - Ambiente (development/production)

## Próximos Passos

- [ ] Adicionar validação com joi ou yup
- [ ] Implementar refresh tokens
- [ ] Adicionar testes unitários
- [ ] Configurar logging
- [ ] Implementar rate limiting
- [ ] Adicionar documentação Swagger/OpenAPI

## Licença

ISC
