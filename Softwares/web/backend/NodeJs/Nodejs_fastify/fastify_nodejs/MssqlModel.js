// config/mssql.js
const sql = require('mssql');
require('dotenv').config();

const sqlConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  server: process.env.DB_SERVER,
  options: {
    encrypt: true, // Use SSL/TLS se estiver usando o Azure
    trustServerCertificate: true, // Use para conexões locais
  },
};

const connectSQLServer = async () => {
  try {
    await sql.connect(sqlConfig);
    console.log('Conectado ao SQL Server com sucesso!');
  } catch (error) {
    console.error('Erro ao conectar ao SQL Server:', error);
  }
};

module.exports = connectSQLServer;
