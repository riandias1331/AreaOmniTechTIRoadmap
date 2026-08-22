import express from "express";
import crypto from "crypto";
import fs from "fs/promises";

const app = express();
const PORT = 3000;

app.use(express.json()); // para POST com JSON

// 1️⃣ API que gera UUIDs
app.get("/uuid", (req, res) => {
  const id = crypto.randomUUID();
  res.json({ uuid: id });
});

// 2️⃣ API que gera hashes com crypto
app.get("/hash/:text", (req, res) => {
  const text = req.params.text;
  const hash = crypto.createHash("sha256").update(text).digest("hex");
  res.json({ original: text, sha256: hash });
});

// 3️⃣ API que gera números aleatórios seguros
app.get("/random", (req, res) => {
  const randomNum = crypto.randomInt(0, 100); // entre 0 e 99
  res.json({ random: randomNum });
});

// 4️⃣ API que lê/escreve arquivos (fs nativo)
// Criar ou atualizar arquivo
app.post("/file", async (req, res) => {
  const { filename, content } = req.body;
  if (!filename || !content) {
    return res.status(400).json({ error: "Informe filename e content" });
  }
  try {
    await fs.writeFile(filename, content);
    res.json({ message: `Arquivo ${filename} criado/atualizado!` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Ler arquivo
app.get("/file/:filename", async (req, res) => {
  const filename = req.params.filename;
  try {
    const content = await fs.readFile(filename, "utf-8");
    res.json({ filename, content });
  } catch (err) {
    res.status(404).json({ error: "Arquivo não encontrado" });
  }
});

// 5️⃣ API que cria tokens aleatórios (tipo API key)
app.get("/token", (req, res) => {
  const token = crypto.randomBytes(32).toString("hex"); // 64 caracteres
  res.json({ token });
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log("Rotas disponíveis:");
  console.log("/uuid -> gera UUID");
  console.log("/hash/:text -> gera hash SHA256");
  console.log("/random -> gera número aleatório");
  console.log("/file [POST] -> criar/atualizar arquivo");
  console.log("/file/:filename [GET] -> ler arquivo");
  console.log("/token -> gera token aleatório");
});
