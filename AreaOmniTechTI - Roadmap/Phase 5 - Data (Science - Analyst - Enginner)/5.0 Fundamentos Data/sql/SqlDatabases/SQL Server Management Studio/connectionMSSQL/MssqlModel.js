// // config/mssql.js
// const sql = require('mssql');
// require('dotenv').config();

// const sqlConfig = {
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
//   server: process.env.DB_SERVER,
//   options: {
//     encrypt: true, // Use SSL/TLS se estiver usando o Azure
//     trustServerCertificate: true, // Use para conexões locais
//   },
// };

// const connectSQLServer = async () => {
//   try {
//     await sql.connect(sqlConfig);
//     console.log('Conectado ao SQL Server com sucesso!');
//   } catch (error) {
//     console.error('Erro ao conectar ao SQL Server:', error);
//   }
// };

// module.exports = connectSQLServer;




//
// Conectar um banco SQL ao Node.js com Express
// Você pode optar por utilizar um driver simples ou um ORM, dependendo do seu projeto. Vou dar um exemplo usando o MySQL com o pacote mysql2.

// Instale o pacote:

// bash
// npm install mysql2
// Crie um arquivo de conexão, por exemplo sql-connection.js:

// javascript
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'seu_usuario',
  password: 'sua_senha',
  database: 'seu_banco'
});

connection.connect(err => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados:', err);
    return;
  }
  console.log('Conexão com MySQL estabelecida.');
});

// module.exports = connection;
// Utilize a conexão em uma rota do Express:

// javascript
const express = require('express');
const connection = require('./sql-connection');

const appSQL = express();

// Exemplo de rota para buscar dados da tabela "usuarios"
appSQL.get('/usuarios', (req, res) => {
  connection.query('SELECT * FROM usuarios', (err, results) => {
    if (err) {
      res.status(500).send(err);
      return;
    }
    res.json(results);
  });
});

appSQL.listen(3001, () => {
  console.log('Servidor SQL rodando na porta 3001');
});
// Se preferir uma abordagem ORM que facilite a manipulação dos dados (modelos, migrations, etc.) e abstraia a sintaxe SQL, experimente o Sequelize. Esse ORM suporta tanto MySQL quanto outros bancos SQL .

