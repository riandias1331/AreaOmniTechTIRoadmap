# Passo a Passo: Conectar React (Vite) com Node.js (Express)

## 1. Configuração do Backend
1. **Inicialize o projeto**:
   - Crie uma pasta para o backend e instale `express`, `cors` e `mongoose`.
   - Configure o servidor com rotas para buscar e criar usuários.
   - Use o middleware `cors` para permitir requisições do frontend.

2. **Estrutura básica**:
   - Crie um modelo para os usuários com `mongoose`.
   - Configure controladores para lidar com as rotas (`GET /users` e `POST /users`).

3. **Inicie o servidor**:
   - Certifique-se de que o MongoDB está rodando e inicie o backend na porta `3333`.

---

## 2. Configuração do Frontend
1. **Inicialize o projeto**:
   - Crie uma pasta para o frontend e configure um projeto React com Vite.
   - Instale `axios` para consumir a API.

2. **Consuma a API**:
   - Use `axios` no `App.jsx` para fazer uma requisição `GET` para `http://localhost:3333/users`.
   - Exiba os dados retornados em uma lista.

3. **Inicie o frontend**:
   - Execute o comando `npm run dev` e acesse o frontend em `http://localhost:5173`.

---

## 3. Teste a Conexão
- Certifique-se de que o backend está rodando em `http://localhost:3333`.
- Verifique se os dados da API estão sendo exibidos corretamente no frontend.

---

## 4. Observações
- Use `console.log` para depurar erros no frontend e backend.
- Certifique-se de que o middleware `cors` está configurado no backend.
- Não retorne informações sensíveis, como senhas, no frontend.