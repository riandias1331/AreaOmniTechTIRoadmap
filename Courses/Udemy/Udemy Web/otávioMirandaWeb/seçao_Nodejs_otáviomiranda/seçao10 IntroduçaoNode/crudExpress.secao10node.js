const express = require('express');
const app = express();
const port = 3000;
 
// CRUD -> create, read, update, delete // criar,ler, atualizar, apagar
//          post   get   put     delete


//http://meusite.com <- get -> entregue a pagina
//http://meusite.com/sobre <- get -> entregue a pagina/sobre
//http://meusite.com/contato <- get -> entregue a pagina/contato
//

// GET
app.get('/', (req, res) => {  //get = na primeira pagina(http://meusite.com/)
    res.send('Hello, World!'); 
})

app.get('/contact', (req, res) => { 
    res.send(`
        <form action = "/" method= "POST"> 
        Nome: <input type="text" name= "nome>
        <button>Enviar<button>
        </form>
        `); 
})

// POST - 
app.post('/', (req, res) => { // vai criar o formulario acima
    res.send('Recebi o Formulário')
})

// PUT


app.listen(port, () => {
    console.log('Sevidor Rodando.');
    console.log('http://localhost:3333');
})