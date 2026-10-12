// Projeto Prático: Criando uma SPA Multi-Página com React + React Router DOM (2026)
// Vamos criar uma Single Page Application (SPA) completa com múltiplas páginas usando React Router DOM v6 (a versão atual em 2026). Tudo passo a passo, pronto para copiar e rodar.
// Objetivo do Projeto
// Uma SPA simples com:

// Home (/)
// Sobre (/about)
// Contato (/contact)
// Página 404 (Not Found)
// Navbar com links ativos
// Transições suaves entre páginas

// Passo 1: Crie o projeto React (com Vite – mais rápido em 2026)
// Abra o terminal e rode:
// Bashnpm create vite@latest minha-spa -- --template react
// cd minha-spa
// npm install
// npm install react-router-dom
// npm run dev

// Passo 2: Estrutura de pastas
// textsrc/
// ├── App.jsx
// ├── main.jsx
// ├── pages/
// │   ├── Home.jsx
// │   ├── About.jsx
// │   ├── Contact.jsx
// │   └── NotFound.jsx
// ├── components/
// │   └── Navbar.jsx
// └── index.css

// Passo 3: Código completo (copie e cole)
// main.jsx
// jsximport React from 'react'
// import ReactDOM from 'react-dom/client'
// import { BrowserRouter } from 'react-router-dom'
// import App from './App.jsx'
// import './index.css'

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <App />
//     </BrowserRouter>
//   </React.StrictMode>
// )
// App.jsx
// jsximport { Routes, Route } from 'react-router-dom'
// import Navbar from './components/Navbar'
// import Home from './pages/Home'
// import About from './pages/About'
// import Contact from './pages/Contact'
// import NotFound from './pages/NotFound'

// function App() {
//   return (
//     <>
//       <Navbar />
//       <div className="container">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </div>
//     </>
//   )
// }

// export default App
// components/Navbar.jsx
// jsximport { NavLink } from 'react-router-dom'

// export default function Navbar() {
//   return (
//     <nav className="navbar">
//       <h1>Minha SPA</h1>
//       <ul>
//         <li>
//           <NavLink 
//             to="/" 
//             className={({ isActive }) => isActive ? 'active' : ''}
//           >
//             Home
//           </NavLink>
//         </li>
//         <li>
//           <NavLink 
//             to="/about" 
//             className={({ isActive }) => isActive ? 'active' : ''}
//           >
//             Sobre
//           </NavLink>
//         </li>
//         <li>
//           <NavLink 
//             to="/contact" 
//             className={({ isActive }) => isActive ? 'active' : ''}
//           >
//             Contato
//           </NavLink>
//         </li>
//       </ul>
//     </nav>
//   )
// }
// pages/Home.jsx
// jsxexport default function Home() {
//   return (
//     <div className="page">
//       <h2>Bem-vindo à Home!</h2>
//       <p>Esta é a página inicial da nossa SPA.</p>
//       <p>Use o menu acima para navegar.</p>
//     </div>
//   )
// }
// pages/About.jsx
// jsxexport default function About() {
//   return (
//     <div className="page">
//       <h2>Sobre Nós</h2>
//       <p>Esta é uma Single Page Application feita com React + React Router DOM.</p>
//       <p>Não recarrega a página ao mudar de rota!</p>
//     </div>
//   )
// }
// pages/Contact.jsx
// jsxexport default function Contact() {
//   return (
//     <div className="page">
//       <h2>Contato</h2>
//       <p>Entre em contato pelo email: exemplo@email.com</p>
//       <form>
//         <input type="text" placeholder="Seu nome" />
//         <textarea placeholder="Sua mensagem"></textarea>
//         <button type="submit">Enviar</button>
//       </form>
//     </div>
//   )
// }
// pages/NotFound.jsx
// jsximport { Link } from 'react-router-dom'

// export default function NotFound() {
//   return (
//     <div className="page">
//       <h2>404 - Página Não Encontrada</h2>
//       <p>Ops! A página que você procura não existe.</p>
//       <Link to="/">Voltar para Home</Link>
//     </div>
//   )
// }
// index.css (estilo básico)
// CSS* {
//   margin: 0;
//   padding: 0;
//   box-sizing: border-box;
// }

// body {
//   font-family: Arial, sans-serif;
//   background: #f4f4f4;
//   color: #333;
// }

// .container {
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 20px;
// }

// .navbar {
//   background: #333;
//   color: white;
//   padding: 1rem;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
// }

// .navbar ul {
//   list-style: none;
//   display: flex;
//   gap: 2rem;
// }

// .navbar a {
//   color: white;
//   text-decoration: none;
//   padding: 0.5rem 1rem;
//   border-radius: 4px;
// }

// .navbar a.active {
//   background: #0066ff;
// }

// .page {
//   background: white;
//   padding: 2rem;
//   margin-top: 2rem;
//   border-radius: 8px;
//   box-shadow: 0 2px 10px rgba(0,0,0,0.1);
// }

// form {
//   margin-top: 1rem;
//   display: flex;
//   flex-direction: column;
//   gap: 1rem;
//   max-width: 400px;
// }

// input, textarea, button {
//   padding: 0.8rem;
//   border: 1px solid #ccc;
//   border-radius: 4px;
// }

// button {
//   background: #0066ff;
//   color: white;
//   border: none;
//   cursor: pointer;
// }

// button:hover {
//   background: #0052cc;
// }