/**Sempre use try/catch em async
Padronize respostas do backend (success/data ou error)
Crie tipos específicos com TypeScript (ApiResponse<T>)
Mostre estados: loading, error, success
Nunca deixe erro "quebrar" a UI (use optional chaining, null checks) */

// types/api.ts
export type ApiResponse<T> = 
  | { success: true; data: T }
  | { success: false; error: string; status?: number }

// Exemplo específico pra login
export type LoginResponse = ApiResponse<{
  token: string;
  user: { id: string; nome: string; email: string };
}>




// import { useState } from 'react';

// export default function LoginForm() {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const handleLogin = async (email: string, senha: string) => {
//     setLoading(true);
//     setError(null);

//     try {
//       const res = await fetch('/api/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, senha }),
//       });

//       const result: LoginResponse = await res.json();

//       if (!res.ok) {
//         // Erro HTTP (400, 401, 500 etc.)
//         throw new Error(result.error || 'Erro desconhecido');
//       }

//       if (result.success) {
//         console.log('Logado!', result.data.token);
//         // Salvar token, redirecionar etc.
//       } else {
//         setError(result.error);
//       }
//     } catch (err) {
//       // Erro de rede ou exceção
//       const message = err instanceof Error ? err.message : 'Falha na conexão';
//       setError(message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       {error && <p className="text-red-500">{error}</p>}
//       {loading && <p>Carregando...</p>}
//       {/* seu form aqui */}
//     </div>
//   );
// }


// Erros no Backend (Node.js + Express + TypeScript)
// No seu backend, retorne sempre respostas padronizadas.
// TypeScript// backend/types.ts
// export type ApiSuccess<T> = { success: true; data: T };
// export type ApiError = { success: false; error: string; status?: number };
// export type ApiResponse<T> = ApiSuccess<T> | ApiError;

// // Função auxiliar
// export const success = <T>(data: T): ApiSuccess<T> => ({ success: true, data });
// export const error = (message: string, status = 400): ApiResponse<never> => ({
//   success: false,
//   error: message,
//   status,
// });
// Uso no controller
// TypeScriptimport { Request, Response } from 'express';
// import { success, error } from './types';

// app.post('/api/login', async (req: Request, res: Response) => {
//   try {
//     const { email, senha } = req.body;

//     if (!email || !senha) {
//       return res.status(400).json(error('Email e senha obrigatórios'));
//     }

//     const user = await findUser(email);
//     if (!user || !comparePassword(senha, user.hash)) {
//       return res.status(401).json(error('Credenciais inválidas'));
//     }

//     const token = generateJWT(user.id);
//     res.json(success({ token, user: { id: user.id, nome: user.nome, email } }));
//   } catch (err) {
//     console.error(err);
//     res.status(500).json(error('Erro interno do servidor'));
//   }
// });
// 3. Erros assíncronos com try/catch em useEffect
// tsxuseEffect(() => {
//   const fetchData = async () => {
//     try {
//       const res = await fetch('/api/projetos');
//       if (!res.ok) throw new Error('Falha ao carregar projetos');

//       const result: ApiResponse<Projeto[]> = await res.json();

//       if (result.success) {
//         setProjetos(result.data);
//       } else {
//         setError(result.error);
//       }
//     } catch (err) {
//       setError('Sem conexão com o servidor');
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchData();
// }, []);
// 4. Bonus: Custom Hook pra reutilizar tratamento de erro
// TypeScript// hooks/useApi.ts
// import { useState } from 'react';

// export function useApi<T>() {
//   const [data, setData] = useState<T | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const request = async (url: string, options?: RequestInit) => {
//     setLoading(true);
//     setError(null);
//     try {
//       const res = await fetch(url, options);
//       const result: ApiResponse<T> = await res.json();

//       if (!res.ok || !result.success) {
//         throw new Error(result.error || 'Erro na requisição');
//       }

//       setData(result.data);
//       return result.data;
//     } catch (err) {
//       const msg = err instanceof Error ? err.message : 'Erro desconhecido';
//       setError(msg);
//       throw err;
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { data, loading, error, request };
// }
// Uso:
// tsxconst { data, loading, error, request } = useApi<Projeto[]>();

// useEffect(() => {
//   request('/api/projetos');
// }, []);