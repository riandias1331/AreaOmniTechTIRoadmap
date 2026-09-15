const fs = require("fs");

fs.readFile("arquivo.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Erro ao ler arquivo:", err.message);
    return;
  }
  console.log(data);
});


import express from "express";
const app = express();

app.get("/", (req, res) => {
  throw new Error("Falha no servidor!");
});

// Middleware de erro (precisa de 4 parâmetros!)
app.use((err, req, res, next) => {
  console.error("Erro:", err.message);
  res.status(500).json({ erro: err.message });
});

app.listen(3000, () => console.log("Servidor rodando!"));

//
async function buscarUsuario(id) {
  try {
    const res = await fetch(`https://api.exemplo.com/users/${id}`);
    if (!res.ok) throw new Error("Usuário não encontrado!");
    return await res.json();
  } catch (err) {
    console.error("Erro ao buscar usuário:", err.message);
  }
}

buscarUsuario(1);
