/*
=====================================================
            GUIA DE REACT.JS — DO ZERO AO AVANÇADO
=====================================================
*/

/* -----------------------------------------------
 0) PRÉ-REQUISITOS & INSTALAÇÃO
----------------------------------------------- *
- Node.js LTS + npm ou pnpm
- Editor (VS Code) + extensões: ES7 React/Redux Snippets, ESLint, Prettier

// Projeto com Vite (recomendado)
npm create vite@latest myapp -- --template react
cd myapp
npm i
npm run dev

// Com TypeScript
npm create vite@latest myapp -- --template react-ts
*/

/* -----------------------------------------------
 1) ARQUITETURA MENTAL DO REACT
----------------------------------------------- *
- UI = função do estado.
- Componentes são funções puras que retornam JSX.
- Dados fluem de cima para baixo (props).
- Hooks dão “estado” e “efeitos” a componentes funcionais.
*/

/* -----------------------------------------------
 2) COMPONENTES, JSX, PROPS
----------------------------------------------- */
function Hello({ name = "Mundo" }) {
  return <h1>Olá, {name}!</h1>;
}

// Uso
export default function App() {
  return (
    <>
      <Hello name="Rian" />
      <Hello />
    </>
  );
}

/* -----------------------------------------------
 3) ESTADO LOCAL: useState
----------------------------------------------- */
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const inc = () => setCount(c => c + 1); // usar função evita bugs
  return (
    <button onClick={inc}>Clicks: {count}</button>
  );
}

/* -----------------------------------------------
 4) EFEITOS COLATERAIS: useEffect
----------------------------------------------- *
- Sincronizar com APIs, timers, eventos do DOM.
- Dependências controlam quando roda.
*/
import { useEffect } from "react";

function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id); // cleanup
  }, []); // roda só 1x
  return <div>{now.toLocaleTimeString()}</div>;
}

/* -----------------------------------------------
 5) LISTAS, KEYS, RENDERIZAÇÃO CONDICIONAL
----------------------------------------------- */
const users = [{ id: 1, n: "Ana" }, { id: 2, n: "Bob" }];

function List() {
  return (
    <ul>
      {users.map(u => (
        <li key={u.id}>{u.n}</li> // key estável e única
      ))}
    </ul>
  );
}

function Conditional({ logged }) {
  return logged ? <p>Bem-vindo!</p> : <a href="/login">Entrar</a>;
}

/* -----------------------------------------------
 6) FORMULÁRIOS (CONTROLLED vs UNCONTROLLED)
----------------------------------------------- */
// Controlled = estado é a fonte da verdade
function LoginForm() {
  const [email, setEmail]   = useState("");
  const [pass, setPass]     = useState("");
  const submit = (e) => { e.preventDefault(); /* enviar */ };
  return (
    <form onSubmit={submit}>
      <input value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" value={pass} onChange={e=>setPass(e.target.value)} />
      <button>Entrar</button>
    </form>
  );
}

// Uncontrolled = usa ref para ler valor no submit
import { useRef } from "react";
function QuickForm() {
  const ref = useRef();
  const submit = (e) => { e.preventDefault(); console.log(ref.current.value); };
  return (
    <form onSubmit={submit}>
      <input ref={ref} />
      <button>Enviar</button>
    </form>
  );
}

/* -----------------------------------------------
 7) BUSCA DE DADOS (fetch/axios) + LOADING/ERROR
----------------------------------------------- */
function Users() {
  const [data, setData]   = useState([]);
  const [loading, setL]   = useState(true);
  const [error, setErr]   = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!r.ok) throw new Error("Falha ao buscar");
        const j = await r.json();
        setData(j);
      } catch (e) {
        setErr(e.message);
      } finally {
        setL(false);
      }
    })();
  }, []);

  if (loading) return <p>Carregando...</p>;
  if (error)   return <p>Erro: {error}</p>;
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}

/* -----------------------------------------------
 8) MEMOIZAÇÃO: useMemo, useCallback, React.memo
----------------------------------------------- */
import { useMemo, useCallback, memo } from "react";

const Child = memo(function Child({ compute, x }) {
  return <div>Resultado: {compute(x)}</div>;
});

function Heavy() {
  const [n, setN] = useState(1);
  const expensive = useMemo(() => n ** 10, [n]); // só recalcula se n mudar
  const compute = useCallback((x) => x * 2, []); // função estável
  return (
    <>
      <div>n^10 = {expensive}</div>
      <Child compute={compute} x={n} />
      <button onClick={()=>setN(n+1)}>+1</button>
    </>
  );
}

/* -----------------------------------------------
 9) REFS: useRef (foco, armazenar mutáveis)
----------------------------------------------- */
function FocusInput() {
  const inputRef = useRef();
  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>Focar</button>
    </>
  );
}

/* -----------------------------------------------
 10) CONTEXTO: useContext (estado global leve)
----------------------------------------------- */
import { createContext, useContext } from "react";

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const login  = (u) => setUser(u);
  const logout = () => setUser(null);
  const value  = { user, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function Profile() {
  const { user } = useContext(AuthContext);
  return <p>{user ? `Olá, ${user.name}` : "Deslogado"}</p>;
}

/* -----------------------------------------------
 11) ROTAS: react-router-dom
----------------------------------------------- */
// npm i react-router-dom
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home()  { return <h2>Home</h2>; }
function About() { return <h2>Sobre</h2>; }

function App() {
  return (
    <BrowserRouter>
      <nav><Link to="/">Home</Link> | <Link to="/about">Sobre</Link></nav>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
      </Routes>
    </BrowserRouter>
  );
}

/* -----------------------------------------------
 12) ESTILOS (CSS Modules, Tailwind, Styled)
----------------------------------------------- */
// CSS Modules
// Button.module.css
// .btn { padding: 8px; border-radius: 8px; }
import styles from "./Button.module.css";
function Button() { return <button className={styles.btn}>OK</button>; }

// Tailwind (instalar e configurar)
// <button className="px-3 py-2 rounded-xl shadow">OK</button>

// styled-components
// npm i styled-components
import styled from "styled-components";
const Box = styled.div`padding:12px;border-radius:12px;`;
function Card() { return <Box>Oi</Box>; }

/* -----------------------------------------------
 13) GERENCIAMENTO DE ESTADO GLOBAL
----------------------------------------------- *
- Context (leve), Redux Toolkit (robusto), Zustand/Jotai (minimalistas)
*/
// Redux Toolkit exemplo mínimo
// npm i @reduxjs/toolkit react-redux
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { Provider, useSelector, useDispatch } from "react-redux";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: { inc: s => { s.value++ } }
});
const store = configureStore({ reducer: { counter: counterSlice.reducer } });

function CounterRTK() {
  const value = useSelector(s => s.counter.value);
  const dispatch = useDispatch();
  return <button onClick={()=>dispatch(counterSlice.actions.inc())}>{value}</button>;
}

function Root() {
  return <Provider store={store}><CounterRTK/></Provider>;
}

/* -----------------------------------------------
 14) CODE SPLITTING, LAZY, SUSPENSE
----------------------------------------------- */
import { lazy, Suspense } from "react";
const LazyPage = lazy(() => import("./pages/LazyPage"));

function RoutesLazy() {
  return (
    <Suspense fallback={<p>Carregando...</p>}>
      <LazyPage />
    </Suspense>
  );
}

/* -----------------------------------------------
 15) ERRO BOUNDARIES (classe) + FALLBACK
----------------------------------------------- */
import React from "react";
class ErrorBoundary extends React.Component {
  constructor(p){ super(p); this.state = { hasError:false }; }
  static getDerivedStateFromError(){ return { hasError:true }; }
  componentDidCatch(err, info){ console.error(err, info); }
  render(){ return this.state.hasError ? <p>Algo quebrou.</p> : this.props.children; }
}
// Uso: <ErrorBoundary><App/></ErrorBoundary>

/* -----------------------------------------------
 16) AMBIENTES, VARIÁVEIS E BUILD
----------------------------------------------- *
- Vite: variáveis iniciam com VITE_
- .env, .env.development, .env.production
// .env
VITE_API_URL=https://api.exemplo.com
// uso:
const api = import.meta.env.VITE_API_URL;

// build & deploy
npm run build
// hospedar em Vercel/Netlify/Render, configurar SPA fallback (200.html)
*/

/* -----------------------------------------------
 17) TESTES (Jest + React Testing Library)
----------------------------------------------- */
// npm i -D vitest @testing-library/react @testing-library/jest-dom
// vite.config: test: { environment: 'jsdom' }
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("Counter", () => {
  it("increments", () => {
    render(<Counter />);
    fireEvent.click(screen.getByText(/Clicks:/));
    expect(screen.getByText(/Clicks: 1/)).toBeInTheDocument();
  });
});

/* -----------------------------------------------
 18) ACESSIBILIDADE & BOAS PRÁTICAS
----------------------------------------------- *
- Use tags semânticas (<main>, <nav>, <button>, <label>)
- Forneça texto alternativo em imagens (alt)
- Foque elementos interativos via teclado
- Evite setState em loops de renderização
- Não derive estado de props quando não necessário
- Evite objetos/arrays inline como props (ou memorize)
*/

/* -----------------------------------------------
 19) PERFORMANCE DICAS
----------------------------------------------- *
- Componentes puros (React.memo)
- Memoize callbacks/valores (useCallback/useMemo)
- Virtualização de listas (react-window)
- Evite re-renders via contextos gigantes (quebre context)
- Lazy loading em rotas/componentes pesados
*/

/* -----------------------------------------------
 20) ALÉM DO REACT PURO (quando usar)
----------------------------------------------- *
- Next.js (SSR/SSG/ISR, rotas, API routes, imagens otimizadas)
- Remix (server-centric, ações/carregadores)
- TanStack Query (cache de dados remoto, revalidação)
- Form libs: React Hook Form, Zod (validação)
*/

/* -----------------------------------------------
 21) ESTRUTURA DE PASTAS (SUGESTÃO)
----------------------------------------------- *
src/
  assets/
  components/
  pages/
  hooks/
  contexts/
  store/
  services/      // api clients
  utils/
  routes/
  styles/
  App.tsx
  main.tsx
*/

/* -----------------------------------------------
  CHECKLIST RÁPIDO PARA PROJETO SÉRIO
----------------------------------------------- *
[ ] ESLint + Prettier configurados
[ ] Env vars (.env) e VITE_API_URL
[ ] Rotas organizadas (react-router)
[ ] ErrorBoundary e fallback de loading
[ ] Fetch com camada de serviço + tratamento de erros
[ ] Estado global (se necessário) bem segmentado
[ ] A11y básico e testes de smoke
[ ] Build e deploy com SPA fallback
*/
/* -----------------------------------------------
  REFERÊNCIAS
----------------------------------------------- *
- https://reactjs.org          (docs oficiais)
- https://redux-toolkit.js.org (Redux Toolkit)
- https://reactrouter.com     (React Router)
- https://testing-library.com  (React Testing Library)
- https://kentcdodds.com      (blog e cursos)
- https://epicreact.dev        (cursos avançados)
- https://frontendmasters.com (cursos pagos)
- https://scrimba.com          (cursos interativos)
- https://dev.to/t/react       (artigos)    
- fim  
----------------------------------------------- */    
