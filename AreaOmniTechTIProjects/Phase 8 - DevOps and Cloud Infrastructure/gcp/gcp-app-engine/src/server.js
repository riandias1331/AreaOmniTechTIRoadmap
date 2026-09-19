import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 8080;

// Corrige caminho do diretório atual (necessário em módulos ES)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configura o EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); // aponta para src/views

// Rota principal
app.get("/", (req, res) => {
  res.render("index", {
    title: "Visualização Rápida EJS 🚀",
    message: "Olá, mundo! Essa página vem direto do EJS dentro de src/views.",
  });
});

// Inicializa servidor
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
