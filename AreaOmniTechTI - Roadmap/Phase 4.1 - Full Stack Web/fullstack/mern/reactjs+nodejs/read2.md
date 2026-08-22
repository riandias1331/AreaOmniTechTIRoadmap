Create a react+vite

                install cors

                install axios{
                    in app.jsx: {
                import { useState, useEffect } from 'react';
                import axios from 'axios';

                function App() {
                    const [users, setUsers] = useState([]); // Estado para armazenar os usuários
                    const [error, setError] = useState(null); // Estado para armazenar erros

                    // Função para buscar os usuários
                    const fetchUsers = async () => {
                        try {
                            const response = await axios.get('http://localhost:3333/users'); // URL da sua API
                            setUsers(response.data); // Atualiza o estado com os dados recebidos
                        } catch (err) {
                        console.log(err)
                            console.error('Erro ao buscar usuários:', err);
                            setError('Erro ao buscar usuários. Tente novamente mais tarde.');
                        }
                    };

                    // useEffect para buscar os usuários ao carregar o componente
                    useEffect(() => {
                        fetchUsers();
                    }, []);

                    return (
                        <div>
                            <h1>Lista de Usuários</h1>
                            {error && <p style={{ color: 'red' }}>{error}</p>} {/* Exibe erro, se houver */}
                            <ul>
                                {users.map((user) => (
                                    <li key={user._id}>{user.name} - {user.email}</li> // Substitua pelos campos da sua API
                                ))}
                            </ul>
                        </div>
                    );
                }

                export default App;

##Create a back