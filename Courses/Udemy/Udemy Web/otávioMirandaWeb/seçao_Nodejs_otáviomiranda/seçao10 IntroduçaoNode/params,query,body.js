const express = require('express');
const app = express();

// body 

//header

// query
        //query params: não seguro;pode passar infinitas informações
            // site.com/usuarios?name=rian&idade=19;
        //route params: inormaçao especifica com ids
            // site.com/usuarios/id

        //body params


// Middleware para parsear JSON
app.use(express.json());

app.get('/', (requisiçao, resposta) => {  // rota '/' principal
    //resposta.send('hello, world!')
    resposta.send(`
        <form action = "/"  method = "POST">
        Nome do cliente: <input type = "text" name = "nome">
        <button> send form </button>
        </form>
    `)
}) 


// Query Params
// query params =  Parâmetros enviados na URL após o ?
//http://localhost:3000/search?query=nodejs&sort=asc   // depois do ?
        app.get('/search', (req, res) => {//http://localhost:3000/search?query=rian&sort=dias
            const query = req.query.query;
            const sort = req.query.sort;
            res.send(`Search query: ${query}, Sort: ${sort}`); //Search query: rian, Sort: dias
        });
        // http://localhost:3000/testes/?nome=rian&sobrenome=dias&idade=19&facebookprofile=REQ.QUERY
        app.get('/testes/:idUsuarios?/:parametro?', (req, res) => {
            console.log(req.params) // /testes/usuario3
            console.log(req.query) // /testes/?chave1=valor1&chave2=valor2...
            // res.send(req.params.facebookprofile) //
            res.send(req.query.nome)
        }) // 

// Route Params
// Route Params: Parâmetros que fazem parte da rota da URL
        app.get('/users/:id', (req, res) => { //http://localhost:3000/users/:id=123
            const userId = req.params.id;
            res.send(`User ID: ${userId}`); //User ID: :id=123
        });

// Body Params
// body -> Dados enviados no corpo da requisição, normalmente usados em requisições POST e PUT.
// 

        app.post('/users', (req, res) => {
            const { name, age } = req.body; // Acessa os dados enviados no corpo da requisição
            res.send(`User name: ${name}, age: ${age}`);
        });
        app.post('/users', (req, res) => {
            const user = req.body;
            res.send(`User received: ${JSON.stringify(user)}`);
        });

//
        app.get('/testes2/:idusuario?/:parametro?', (req, res) => { //http://localhost:3333/testes/123/1234/?nome=%22rian%22&idade=%2219%22
            
            console.log(req.params) //{ idusuarios: '123', parametro: '1234' }
            console.log(req.params) //{ }
            console.log(req.query) //{ nome: '"rian"', idade: '"19"' }
            console.log(req.query.nome) //{ nome: '"rian"'}
            res.send('recebi o formulario') 
        })

// Iniciar o servidor
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
